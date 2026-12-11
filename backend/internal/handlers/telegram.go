package handlers

import (
	"bytes"
	"encoding/json"
	"fmt"
	"log"
	"net/http"
	"os"
	"strings"
	"time"

	"registration-backend/internal/models"
)

func postJSON(url string, body []byte) (*http.Response, error) {
	client := &http.Client{Timeout: 10 * time.Second}
	return client.Post(url, "application/json", bytes.NewReader(body))
}

// notifyTelegram отправляет уведомление о новой заявке в Telegram.
// Настройки читаются из БД (их меняет админка), с фолбэком на env.
// Без настроек Telegram уведомление пропускается без записи данных заявки в лог.
func (h *Handler) notifyTelegram(req models.ApplicationRequest) {
	token := h.getSetting(settingTelegramToken, os.Getenv("TELEGRAM_BOT_TOKEN"))
	chatID := h.getSetting(settingTelegramChatID, os.Getenv("TELEGRAM_CHAT_ID"))

	if token == "" || chatID == "" {
		log.Printf("telegram notification skipped: credentials are not configured")
		return
	}

	duration := "—"
	if req.DurationDays != nil {
		duration = fmt.Sprintf("%d дн.", *req.DurationDays)
	}

	group := req.PeopleGroup
	if group == "" {
		group = models.PeopleGroupForCount(req.PeopleCount)
	}
	people := peopleGroupLabel(group)

	text := fmt.Sprintf(
		"🆕 *Новая заявка*\n\n"+
			"👤 ФИО: %s\n"+
			"📞 Телефон: %s\n"+
			"✉️ Email: %s\n"+
			"🏠 Тип: %s\n"+
			"📍 Регион: %s\n"+
			"📅 Срок: %s\n"+
			"👥 Группа: %s\n"+
			"🔗 Источник: %s\n"+
			"💬 Комментарий: %s",
		escapeMarkdown(req.FullName),
		escapeMarkdown(req.Phone),
		dashIfEmpty(escapeMarkdown(req.Email)),
		serviceLabel(req.ServiceType),
		dashIfEmpty(escapeMarkdown(req.Region)),
		duration,
		people,
		dashIfEmpty(escapeMarkdown(req.Source)),
		dashIfEmpty(escapeMarkdown(req.Message)),
	)

	payload := map[string]string{
		"chat_id":    chatID,
		"text":       text,
		"parse_mode": "Markdown",
	}
	body, err := json.Marshal(payload)
	if err != nil {
		log.Printf("telegram marshal error: %v", err)
		return
	}

	resp, err := postJSON("https://api.telegram.org/bot"+token+"/sendMessage", body)
	if err != nil {
		log.Printf("telegram send error: %v", err)
		return
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 300 {
		log.Printf("telegram API status: %d", resp.StatusCode)
	}
}

func peopleGroupLabel(group string) string {
	switch group {
	case "1":
		return "1 человек"
	case "2":
		return "2 человека"
	case "3-4":
		return "3–4 участника (расчёт от 3)"
	case "5+":
		return "5+ участников (расчёт от 5)"
	default:
		return "не указана"
	}
}

func serviceLabel(t string) string {
	switch t {
	case "temporary":
		return "Временная регистрация"
	case "permanent":
		return "Постоянная регистрация"
	}
	return t
}

func dashIfEmpty(s string) string {
	if s == "" {
		return "—"
	}
	return s
}

func escapeMarkdown(s string) string {
	r := strings.NewReplacer("_", "\\_", "*", "\\*", "`", "\\`", "[", "\\[")
	return r.Replace(s)
}
