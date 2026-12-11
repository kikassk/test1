package handlers

import (
	"database/sql"
	"errors"
	"net/http"
	"regexp"
	"strconv"
	"strings"
	"time"

	"registration-backend/internal/models"

	"github.com/gin-gonic/gin"
)

// Track returns the application stage only when a valid tracking capability is provided.
func (h *Handler) Track(c *gin.Context) {
	c.Header("Cache-Control", "no-store")
	tokenHash, err := trackingTokenHash(c.GetHeader("X-Tracking-Token"))
	if err != nil {
		c.JSON(http.StatusNotFound, gin.H{"error": "Заявка не найдена"})
		return
	}

	var resp models.TrackResponse
	err = h.db.Get(&resp, "SELECT id, stage, created_at FROM applications WHERE tracking_token_hash = $1", tokenHash)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			c.JSON(http.StatusNotFound, gin.H{"error": "Заявка не найдена"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Не удалось получить статус заявки"})
		return
	}

	c.JSON(http.StatusOK, resp)
}

// GetBlog — GET /api/blog (список статей без контента)
func (h *Handler) GetBlog(c *gin.Context) {
	var posts []models.PostListItem
	err := h.db.Select(&posts, `
        SELECT id, slug, title, excerpt, tag, reading_time, published_at
        FROM posts ORDER BY published_at DESC`)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to fetch posts"})
		return
	}
	if posts == nil {
		posts = []models.PostListItem{}
	}
	c.JSON(http.StatusOK, posts)
}

var slugRegexp = regexp.MustCompile(`^[a-z0-9\-]+$`)

// GetPost — GET /api/blog/:slug
func (h *Handler) GetPost(c *gin.Context) {
	slug := strings.TrimSpace(c.Param("slug"))
	if !slugRegexp.MatchString(slug) {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Некорректный адрес статьи"})
		return
	}

	var post models.Post
	err := h.db.Get(&post, `
        SELECT id, slug, title, excerpt, content, tag, reading_time, published_at
        FROM posts WHERE slug = $1`, slug)
	if err != nil {
		if errors.Is(err, sql.ErrNoRows) {
			c.JSON(http.StatusNotFound, gin.H{"error": "Статья не найдена"})
			return
		}
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Не удалось загрузить статью"})
		return
	}

	c.JSON(http.StatusOK, post)
}

// PayDemo — POST /api/pay/demo
// Демо-интеграция платежей: имитирует создание платежа (ЮKassa-совместимый ответ).
func (h *Handler) PayDemo(c *gin.Context) {
	var req models.PayDemoRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Некорректные параметры платежа"})
		return
	}

	// Подтверждаем, что заявка существует (без персональных данных)
	var exists bool
	if err := h.db.Get(&exists, "SELECT EXISTS(SELECT 1 FROM applications WHERE id = $1)", req.ApplicationID); err != nil || !exists {
		c.JSON(http.StatusNotFound, gin.H{"error": "Заявка не найдена"})
		return
	}

	paymentID := "pay_demo_" + strconv.FormatInt(time.Now().UnixNano(), 36)

	c.JSON(http.StatusOK, models.PayDemoResponse{
		PaymentID: paymentID,
		Status:    "succeeded",
		Amount:    1000, // демо-сумма
		Method:    req.Method,
	})
}

// UpdateApplicationStage — PATCH /api/admin/applications/:id/stage
func (h *Handler) UpdateApplicationStage(c *gin.Context) {
	id, err := strconv.Atoi(c.Param("id"))
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid id"})
		return
	}

	var req models.StageUpdateRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Некорректный этап"})
		return
	}

	result, err := h.db.Exec("UPDATE applications SET stage = $1 WHERE id = $2", req.Stage, id)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": "Failed to update stage"})
		return
	}
	rows, _ := result.RowsAffected()
	if rows == 0 {
		c.JSON(http.StatusNotFound, gin.H{"error": "Application not found"})
		return
	}

	c.JSON(http.StatusOK, gin.H{"stage": req.Stage})
}
