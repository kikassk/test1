package database

import (
	"fmt"

	"github.com/jmoiron/sqlx"
)

func Migrate(db *sqlx.DB) error {
	queries := []string{
		`CREATE TABLE IF NOT EXISTS services (
            id SERIAL PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            type VARCHAR(50) NOT NULL,
            description TEXT,
            price_from INTEGER NOT NULL,
            duration_days INTEGER,
            created_at TIMESTAMP DEFAULT NOW()
        )`,
		`CREATE TABLE IF NOT EXISTS applications (
            id SERIAL PRIMARY KEY,
            full_name VARCHAR(255) NOT NULL,
            phone VARCHAR(50) NOT NULL,
            email VARCHAR(255),
            service_type VARCHAR(50) NOT NULL,
            region VARCHAR(255),
            duration_days INTEGER,
            message TEXT,
            status VARCHAR(50) DEFAULT 'new',
            stage INTEGER DEFAULT 0,
            created_at TIMESTAMP DEFAULT NOW()
        )`,
		`CREATE TABLE IF NOT EXISTS posts (
            id SERIAL PRIMARY KEY,
            slug VARCHAR(255) UNIQUE NOT NULL,
            title VARCHAR(500) NOT NULL,
            excerpt TEXT,
            content TEXT NOT NULL,
            tag VARCHAR(100),
            reading_time INTEGER DEFAULT 5,
            published_at TIMESTAMP DEFAULT NOW(),
            created_at TIMESTAMP DEFAULT NOW()
        )`,
		`CREATE TABLE IF NOT EXISTS price_config (
            id SERIAL PRIMARY KEY,
            service_type VARCHAR(50) NOT NULL,
            region VARCHAR(100) NOT NULL,
            duration_days INTEGER NOT NULL,
            price INTEGER NOT NULL,
            created_at TIMESTAMP DEFAULT NOW(),
            UNIQUE(service_type, region, duration_days)
        )`,
	}

	for i, q := range queries {
		if _, err := db.Exec(q); err != nil {
			return fmt.Errorf("migration %d failed: %w", i+1, err)
		}
	}

	// Upgrades for databases created by earlier versions
	alters := []string{
		`ALTER TABLE applications ADD COLUMN IF NOT EXISTS stage INTEGER DEFAULT 0`,
		// Источник лида и количество человек (селектор на сайте)
		`ALTER TABLE applications ADD COLUMN IF NOT EXISTS source VARCHAR(100) DEFAULT ''`,
		`ALTER TABLE applications ADD COLUMN IF NOT EXISTS people_count INTEGER DEFAULT 1`,
		`ALTER TABLE applications ADD COLUMN IF NOT EXISTS people_group VARCHAR(10) NOT NULL DEFAULT ''`,
		`ALTER TABLE applications ADD COLUMN IF NOT EXISTS tracking_token_hash VARCHAR(64)`,
		`CREATE UNIQUE INDEX IF NOT EXISTS applications_tracking_token_hash_key
         ON applications (tracking_token_hash) WHERE tracking_token_hash IS NOT NULL`,
		// Переводим только прежнюю цену по умолчанию, не затрагивая вручную изменённые тарифы.
		`UPDATE price_config SET price = 100000
         WHERE service_type = 'permanent' AND region = 'Москва'
           AND duration_days = 0 AND price = 20000`,
		// Срок «3 года» (1095 дней) отсутствовал в прайсе — квиз брал цену
		// 90 дней через fallback. Добавляем строки (идемпотентно).
		`INSERT INTO price_config (service_type, region, duration_days, price)
         SELECT v.service_type, v.region, v.duration_days, v.price
         FROM (VALUES
            ('temporary', 'Москва', 1095, 13000),
            ('temporary', 'Санкт-Петербург', 1095, 11000),
            ('temporary', 'Регионы РФ', 1095, 7000)
         ) AS v(service_type, region, duration_days, price)
         WHERE NOT EXISTS (
            SELECT 1 FROM price_config p
            WHERE p.service_type = v.service_type
              AND p.region = v.region
              AND p.duration_days = v.duration_days
         )`,
	}
	for i, q := range alters {
		if _, err := db.Exec(q); err != nil {
			return fmt.Errorf("alter %d failed: %w", i+1, err)
		}
	}

	return nil
}
