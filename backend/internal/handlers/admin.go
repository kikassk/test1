package handlers

import (
	"crypto/subtle"
	"log"
	"net/http"
	"os"
	"strconv"
	"strings"
	"sync"
	"time"

	"registration-backend/internal/models"
	"registration-backend/internal/security"

	"github.com/gin-gonic/gin"
)

// AdminAuth checks the configured admin token using a constant-time comparison.
// Дополнительно ограничивает количество неудачных попыток входа с одного IP,
// чтобы защитить токен от перебора.
func (h *Handler) AdminAuth() gin.HandlerFunc {
	token := os.Getenv("ADMIN_TOKEN")
	if security.ValidateAdminToken(token) != nil {
		return func(c *gin.Context) {
			c.JSON(http.StatusServiceUnavailable, gin.H{"error": "Admin API disabled"})
			c.Abort()
		}
	}

	const maxFailures = 10
	const window = time.Minute
	type failEntry struct {
		count int
		start time.Time
	}
	var (
		mu       sync.Mutex
		failures = make(map[string]*failEntry)
	)

	return func(c *gin.Context) {
		ip := c.ClientIP()

		mu.Lock()
		f, ok := failures[ip]
		if !ok || time.Since(f.start) > window {
			f = &failEntry{count: 0, start: time.Now()}
			failures[ip] = f
		}
		blocked := f.count >= maxFailures
		mu.Unlock()

		if blocked {
			c.JSON(http.StatusTooManyRequests, gin.H{"error": "Слишком много попыток входа. Попробуйте позже."})
			c.Abort()
			return
		}

		if subtle.ConstantTimeCompare([]byte(c.GetHeader("X-Admin-Token")), []byte(token)) != 1 {
			mu.Lock()
			failures[ip].count++
			mu.Unlock()
			c.JSON(http.StatusUnauthorized, gin.H{"error": "Unauthorized"})
			c.Abort()
			return
		}

		mu.Lock()
		delete(failures, ip)
		mu.Unlock()
		c.Next()
	}
}

// ListApplications — GET /api/admin/applications?status=&q=&page=&limit=
func (h *Handler) ListApplications(c *gin.Context) {
	status := strings.TrimSpace(c.Query("status"))
	q := strings.TrimSpace(c.Query("q"))
	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	limit, _ := strconv.Atoi(c.DefaultQuery("limit", "50"))
	if page < 1 {
		page = 1
	}
	if limit < 1 || limit > 200 {
		limit = 50
	}
	offset := (page - 1) * limit

	if status != "" && status != "new" && status != "in_progress" && status != "done" {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Некорректный статус"})
		return
	}

	where := []string{}
	args := []interface{}{}
	argIdx := 1

	if status != "" {
		where = append(where, "status = $"+strconv.Itoa(argIdx))
		args = append(args, status)
		argIdx++
	}
	if q != "" {
		// Экранируем служебные символы LIKE, чтобы «%%%» не превращался в «match anything»
		likeEscaper := strings.NewReplacer(`\`, `\\`, `%`, `\%`, `_`, `\_`)
		where = append(where, "(full_name ILIKE $"+strconv.Itoa(argIdx)+" OR phone ILIKE $"+strconv.Itoa(argIdx)+" OR email ILIKE $"+strconv.Itoa(argIdx)+")")
		args = append(args, "%"+likeEscaper.Replace(q)+"%")
		argIdx++
	}

	whereClause := ""
	if len(where) > 0 {
		whereClause = " WHERE " + strings.Join(where, " AND ")
	}

	var total int
	if err := h.db.Get(&total, "SELECT COUNT(*) FROM applications"+whereClause, args...); err != nil {
		log.Printf("admin list count error: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to count applications"})
		return
	}

	query := "SELECT * FROM applications" + whereClause +
		" ORDER BY created_at DESC LIMIT $" + strconv.Itoa(argIdx) + " OFFSET $" + strconv.Itoa(argIdx+1)
	args = append(args, limit, offset)

	var apps []models.Application
	if err := h.db.Select(&apps, query, args...); err != nil {
		log.Printf("admin list select error: %v", err)
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch applications"})
		return
	}
	if apps == nil {
		apps = []models.Application{}
	}

	c.JSON(http.StatusOK, gin.H{
		"items": apps,
		"total": total,
		"page":  page,
		"limit": limit,
	})
}

// UpdateApplicationStatus — PATCH /api/admin/applications/:id/status
func (h *Handler) UpdateApplicationStatus(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid id"})
		return
	}

	var req models.StatusUpdateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Некорректный статус"})
		return
	}

	result, err := h.db.Exec("UPDATE applications SET status = $1 WHERE id = $2", req.Status, id)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update status"})
		return
	}
	rows, _ := result.RowsAffected()
	if rows == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Application not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"status": req.Status})
}

// RateLimit — простой in-memory rate limit: не более 5 заявок в минуту с одного IP.
func (h *Handler) RateLimit() gin.HandlerFunc {
	type entry struct {
		count int
		start time.Time
	}
	var (
		mu      sync.Mutex
		buckets = map[string]*entry{}
	)

	// периодическая очистка
	go func() {
		for range time.Tick(time.Hour) {
			mu.Lock()
			now := time.Now()
			for k, v := range buckets {
				if now.Sub(v.start) > time.Minute {
					delete(buckets, k)
				}
			}
			mu.Unlock()
		}
	}()

	return func(c *gin.Context) {
		ip := c.ClientIP()
		mu.Lock()
		b, ok := buckets[ip]
		if !ok || time.Since(b.start) > time.Minute {
			buckets[ip] = &entry{count: 1, start: time.Now()}
			mu.Unlock()
			c.Next()
			return
		}
		b.count++
		count := b.count
		mu.Unlock()

		if count > 5 {
			c.JSON(http.StatusTooManyRequests, gin.H{"error": "Слишком много запросов. Попробуйте позже."})
			c.Abort()
			return
		}
		c.Next()
	}
}
