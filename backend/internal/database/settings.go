package database

import (
	"log"

	"github.com/jmoiron/sqlx"
)

// EnsureSettings создаёт таблицу настроек интеграций (Telegram / WhatsApp).
// Вызывается отдельно от Migrate, чтобы не смешивать базовые миграции
// с настройками, которые админ меняет через админку.
func EnsureSettings(db *sqlx.DB) error {
	_, err := db.Exec(`
		CREATE TABLE IF NOT EXISTS settings (
			key        VARCHAR(100) PRIMARY KEY,
			value      TEXT NOT NULL DEFAULT '',
			updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
		)`)
	if err != nil {
		return err
	}
	log.Println("settings table ensured")
	return nil
}
