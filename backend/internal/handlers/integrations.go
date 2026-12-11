package handlers

import (
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"github.com/gin-gonic/gin"
)

// Ключи настроек интеграций в таблице settings.
const (
	settingTelegramToken  = "telegram_bot_token"
	settingTelegramChatID = "telegram_chat_id"
	settingWhatsAppNumber = "whatsapp_number"
)

// getSetting читает настройку из БД; при пустом значении — фолбэк на env.
func (h *Handler) getSetting(key, envFallback string) string {
	var value string
	err := h.db.Get(&value, "SELECT value FROM settings WHERE key = $1", key)
	if err == nil && strings.TrimSpace(value) != "" {
		return strings.TrimSpace(value)
	}
	return envFallback
}

func (h *Handler) setSetting(key, value string) error {
	_, err := h.db.Exec(`
		INSERT INTO settings (key, value, updated_at)
		VALUES ($1, $2, NOW())
		ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = NOW()`,
		key, value)
	return err
}

type integrationsResponse struct {
	TelegramToken  string `json:"telegram_token"`
	TelegramChatID string `json:"telegram_chat_id"`
	WhatsAppNumber string `json:"whatsapp_number"`
	// TelegramConfigured — бот реально настроен и уведомления уходят
	TelegramConfigured bool `json:"telegram_configured"`
	// WhatsAppConfigured — есть номер для ссылок wa.me
	WhatsAppConfigured bool `json:"whatsapp_configured"`
}

// GetIntegrations — GET /api/admin/integrations
func (h *Handler) GetIntegrations(c *gin.Context) {
	c.Header("Cache-Control", "no-store")
	c.JSON(http.StatusOK, integrationsResponse{
		TelegramToken:  h.getSetting(settingTelegramToken, os.Getenv("TELEGRAM_BOT_TOKEN")),
		TelegramChatID: h.getSetting(settingTelegramChatID, os.Getenv("TELEGRAM_CHAT_ID")),
		WhatsAppNumber: h.getSetting(settingWhatsAppNumber, os.Getenv("WHATSAPP_NUMBER")),
		TelegramConfigured: h.getSetting(settingTelegramToken, os.Getenv("TELEGRAM_BOT_TOKEN")) != "" &&
			h.getSetting(settingTelegramChatID, os.Getenv("TELEGRAM_CHAT_ID")) != "",
		WhatsAppConfigured: h.getSetting(settingWhatsAppNumber, os.Getenv("WHATSAPP_NUMBER")) != "",
	})
}

type integrationsRequest struct {
	TelegramToken  string `json:"telegram_token"`
	TelegramChatID string `json:"telegram_chat_id"`
	WhatsAppNumber string `json:"whatsapp_number"`
}

// UpdateIntegrations — PUT /api/admin/integrations
func (h *Handler) UpdateIntegrations(c *gin.Context) {
	var req integrationsRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Некорректный запрос"})
		return
	}

	// WhatsApp: допускаем только цифры, пробелы, скобки, дефисы, плюс
	wa := strings.TrimSpace(req.WhatsAppNumber)
	if wa != "" {
		cleaned := strings.Map(func(r rune) rune {
			if r >= '0' && r <= '9' || r == '+' || r == ' ' || r == '-' || r == '(' || r == ')' {
				return r
			}
			return -1
		}, wa)
		if cleaned == "" {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Некорректный номер WhatsApp"})
			return
		}
		wa = cleaned
	}

	// Telegram chat id: целое число (может быть со знаком минус)
	chat := strings.TrimSpace(req.TelegramChatID)
	if chat != "" {
		if _, err := fmt.Sscanf(chat, "%d", new(int)); err != nil || !isDigitsOrSign(chat) {
			c.JSON(http.StatusBadRequest, gin.H{"error": "Chat ID должен быть числом (например, -1001234567890)"})
			return
		}
	}

	pairs := map[string]string{
		settingTelegramToken:  strings.TrimSpace(req.TelegramToken),
		settingTelegramChatID: chat,
		settingWhatsAppNumber: wa,
	}
	for key, value := range pairs {
		if err := h.setSetting(key, value); err != nil {
			log.Printf("settings save error (%s): %v", key, err)
			c.JSON(http.StatusInternalServerError, gin.H{"error": "Не удалось сохранить настройки"})
			return
		}
	}

	c.JSON(http.StatusOK, gin.H{"ok": true})
}

func isDigitsOrSign(s string) bool {
	for i, r := range s {
		if r == '-' && i == 0 {
			continue
		}
		if r < '0' || r > '9' {
			return false
		}
	}
	return len(s) > 0
}

// TestIntegrations — POST /api/admin/integrations/test
// При настроенном токене отправляет реальное тестовое сообщение в Telegram,
// иначе возвращает имитацию (заглушка).
func (h *Handler) TestIntegrations(c *gin.Context) {
	token := h.getSetting(settingTelegramToken, os.Getenv("TELEGRAM_BOT_TOKEN"))
	chatID := h.getSetting(settingTelegramChatID, os.Getenv("TELEGRAM_CHAT_ID"))

	if token == "" || chatID == "" {
		c.JSON(http.StatusOK, gin.H{
			"ok":     true,
			"mode":   "simulated",
			"detail": "Telegram не настроен — уведомление имитировано. Заполните токен и Chat ID.",
		})
		return
	}

	text := "✅ *Тестовое уведомление*\n\nИнтеграция Telegram настроена правильно. Новые заявки с сайта будут приходить в этот чат."
	payload := map[string]string{
		"chat_id":    chatID,
		"text":       text,
		"parse_mode": "Markdown",
	}
	body, err := json.Marshal(payload)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"ok": false, "detail": "Ошибка подготовки сообщения"})
		return
	}

	start := time.Now()
	resp, err := postJSON("https://api.telegram.org/bot"+token+"/sendMessage", body)
	if err != nil {
		c.JSON(http.StatusOK, gin.H{"ok": false, "mode": "error", "detail": "Telegram API недоступен: " + err.Error()})
		return
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 300 {
		c.JSON(http.StatusOK, gin.H{"ok": false, "mode": "error", "detail": fmt.Sprintf("Telegram API ответил %d — проверьте токен и Chat ID", resp.StatusCode)})
		return
	}

	c.JSON(http.StatusOK, gin.H{
		"ok":     true,
		"mode":   "sent",
		"detail": fmt.Sprintf("Тестовое сообщение отправлено за %d мс", time.Since(start).Milliseconds()),
	})
}
