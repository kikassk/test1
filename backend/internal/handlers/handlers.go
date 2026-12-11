package handlers

import (
	"database/sql"
	"errors"
	"net/http"
	"regexp"
	"strings"
	"time"

	"registration-backend/internal/models"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
)

type Handler struct {
	db *sqlx.DB
}

func NewHandler(db *sqlx.DB) *Handler {
	return &Handler{db: db}
}

var phoneRegexp = regexp.MustCompile(`^\+?[0-9\s\-\(\)]{10,20}$`)

// Health godoc
// @Summary Health check
// @Router /api/health [get]
func (h *Handler) Health(c *gin.Context) {
	c.JSON(http.StatusOK, models.HealthResponse{Status: "ok"})
}

// GetServices godoc
// @Summary Get all services
// @Router /api/services [get]
func (h *Handler) GetServices(c *gin.Context) {
	var services []models.Service
	err := h.db.Select(&services, "SELECT * FROM services ORDER BY id")
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch services"})
		return
	}
	c.JSON(http.StatusOK, services)
}

// Calculate godoc
// @Summary Calculate price
// @Router /api/calculate [post]
func (h *Handler) Calculate(c *gin.Context) {
	var req models.CalculateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Некорректные параметры расчёта"})
		return
	}

	req.ServiceType = strings.TrimSpace(req.ServiceType)
	req.Region = strings.TrimSpace(req.Region)
	req.PeopleGroup = strings.TrimSpace(req.PeopleGroup)
	if req.PeopleGroup != "" {
		req.PeopleCount = models.PeopleGroupMinimum(req.PeopleGroup)
	} else if req.PeopleCount == 0 {
		req.PeopleCount = 1
	}
	if req.PeopleGroup == "" {
		req.PeopleGroup = models.PeopleGroupForCount(req.PeopleCount)
	}

	var price int

	query := `SELECT price FROM price_config WHERE service_type = $1 AND region = $2 AND duration_days = $3`
	err := h.db.Get(&price, query, req.ServiceType, req.Region, req.DurationDays)
	from := false
	if err != nil && !errors.Is(err, sql.ErrNoRows) {
		// Ошибка БД (обрыв соединения и т.п.) — это не «цена не найдена»
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Не удалось рассчитать стоимость. Попробуйте позже."})
		return
	}
	if err != nil {
		// Точной строки нет — берём минимальную цену по типу и региону
		// и честно помечаем результат как ориентировочный («от»).
		query = `SELECT price FROM price_config WHERE service_type = $1 AND region = $2 ORDER BY price ASC LIMIT 1`
		err = h.db.Get(&price, query, req.ServiceType, req.Region)
		if err != nil {
			if errors.Is(err, sql.ErrNoRows) {
				c.JSON(http.StatusNotFound, gin.H{"error": "Стоимость для выбранных параметров не найдена. Уточните у специалиста."})
				return
			}
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Не удалось рассчитать стоимость. Попробуйте позже."})
			return
		}
		from = true
	}

	totalPrice, discountPercent := familyTotal(price, req.PeopleCount)
	c.JSON(http.StatusOK, models.CalculateResponse{
		Price:           price,
		TotalPrice:      totalPrice,
		PeopleCount:     req.PeopleCount,
		PeopleGroup:     req.PeopleGroup,
		DiscountPercent: discountPercent,
		Region:          req.Region,
		Message:         "Стоимость рассчитана",
		From:            from,
	})
}

// CreateApplication godoc
// @Summary Create application
// @Router /api/application [post]
func (h *Handler) CreateApplication(c *gin.Context) {
	var req models.ApplicationRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Проверьте правильность заполнения полей"})
		return
	}

	req.FullName = strings.TrimSpace(req.FullName)
	req.Phone = strings.TrimSpace(req.Phone)
	req.Email = strings.TrimSpace(req.Email)
	req.Website = strings.TrimSpace(req.Website)
	req.Source = strings.TrimSpace(req.Source)
	req.PeopleGroup = strings.TrimSpace(req.PeopleGroup)

	if !phoneRegexp.MatchString(req.Phone) {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Некорректный формат телефона"})
		return
	}

	// Honeypot: людьми скрытое поле не заполняется. Отвечаем как на успех,
	// но заявку не сохраняем — бот не получает сигнала об отклонении.
	if req.Website != "" {
		c.JSON(http.StatusCreated, gin.H{
			"id":         0,
			"status":     "success",
			"message":    "Заявка успешно отправлена",
			"created_at": time.Now(),
		})
		return
	}

	if req.Email == "" {
		req.Email = ""
	}

	if req.PeopleGroup != "" {
		req.PeopleCount = models.PeopleGroupMinimum(req.PeopleGroup)
	} else if req.PeopleCount < 1 {
		req.PeopleCount = 1
	}
	if req.PeopleGroup == "" {
		req.PeopleGroup = models.PeopleGroupForCount(req.PeopleCount)
	}

	trackingToken, trackingTokenHash, err := generateTrackingToken()
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Не удалось создать защищённую ссылку для заявки"})
		return
	}

	query := `
        INSERT INTO applications (full_name, phone, email, service_type, region, duration_days, message, status, source, people_count, people_group, tracking_token_hash)
        VALUES ($1, $2, $3, $4, $5, $6, $7, 'new', $8, $9, $10, $11)
        RETURNING id, created_at
    `

	var app models.Application
	err = h.db.QueryRowx(
		query,
		req.FullName,
		req.Phone,
		req.Email,
		req.ServiceType,
		req.Region,
		req.DurationDays,
		req.Message,
		req.Source,
		req.PeopleCount,
		req.PeopleGroup,
		trackingTokenHash,
	).StructScan(&app)

	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Не удалось создать заявку. Попробуйте позже."})
		return
	}

	// Fire-and-forget Telegram notification
	go h.notifyTelegram(req)

	c.JSON(http.StatusCreated, gin.H{
		"id":             app.ID,
		"status":         "success",
		"message":        "Заявка успешно отправлена",
		"created_at":     app.CreatedAt,
		"tracking_token": trackingToken,
	})
}
