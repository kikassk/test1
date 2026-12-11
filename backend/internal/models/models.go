package models

import "time"

type Service struct {
	ID           int       `json:"id" db:"id"`
	Name         string    `json:"name" db:"name"`
	Type         string    `json:"type" db:"type"`
	Description  string    `json:"description" db:"description"`
	PriceFrom    int       `json:"price_from" db:"price_from"`
	DurationDays *int      `json:"duration_days,omitempty" db:"duration_days"`
	CreatedAt    time.Time `json:"created_at" db:"created_at"`
}

type Application struct {
	ID                int       `json:"id" db:"id"`
	FullName          string    `json:"full_name" db:"full_name"`
	Phone             string    `json:"phone" db:"phone"`
	Email             string    `json:"email,omitempty" db:"email"`
	ServiceType       string    `json:"service_type" db:"service_type"`
	Region            string    `json:"region,omitempty" db:"region"`
	DurationDays      *int      `json:"duration_days,omitempty" db:"duration_days"`
	Message           string    `json:"message,omitempty" db:"message"`
	Status            string    `json:"status" db:"status"`
	Stage             int       `json:"stage" db:"stage"`
	Source            string    `json:"source,omitempty" db:"source"`
	PeopleCount       int       `json:"people_count" db:"people_count"`
	PeopleGroup       string    `json:"people_group" db:"people_group"`
	TrackingTokenHash *string  `json:"-" db:"tracking_token_hash"`
	CreatedAt         time.Time `json:"created_at" db:"created_at"`
}

type Post struct {
	ID          int       `json:"id" db:"id"`
	Slug        string    `json:"slug" db:"slug"`
	Title       string    `json:"title" db:"title"`
	Excerpt     string    `json:"excerpt" db:"excerpt"`
	Content     string    `json:"content" db:"content"`
	Tag         string    `json:"tag" db:"tag"`
	ReadingTime int       `json:"reading_time" db:"reading_time"`
	PublishedAt time.Time `json:"published_at" db:"published_at"`
}

// PostListItem — контент статьи не отдаём в списке
type PostListItem struct {
	ID          int       `json:"id" db:"id"`
	Slug        string    `json:"slug" db:"slug"`
	Title       string    `json:"title" db:"title"`
	Excerpt     string    `json:"excerpt" db:"excerpt"`
	Tag         string    `json:"tag" db:"tag"`
	ReadingTime int       `json:"reading_time" db:"reading_time"`
	PublishedAt time.Time `json:"published_at" db:"published_at"`
}

// TrackResponse — публичный ответ трекера (без персональных данных)
type TrackResponse struct {
	ID        int       `json:"id" db:"id"`
	Stage     int       `json:"stage" db:"stage"`
	CreatedAt time.Time `json:"created_at" db:"created_at"`
}

type StageUpdateRequest struct {
	Stage int `json:"stage" binding:"min=0,max=4"`
}

type PayDemoRequest struct {
	ApplicationID int    `json:"application_id" binding:"required,min=1"`
	Method        string `json:"method" binding:"required,oneof=card sbp"`
}

type PayDemoResponse struct {
	PaymentID string `json:"payment_id"`
	Status    string `json:"status"`
	Amount    int    `json:"amount"`
	Method    string `json:"method"`
}

type PriceConfig struct {
	ID           int       `json:"id" db:"id"`
	ServiceType  string    `json:"service_type" db:"service_type"`
	Region       string    `json:"region" db:"region"`
	DurationDays int       `json:"duration_days" db:"duration_days"`
	Price        int       `json:"price" db:"price"`
	CreatedAt    time.Time `json:"created_at" db:"created_at"`
}

type CalculateRequest struct {
	ServiceType  string `json:"service_type" binding:"required"`
	Region       string `json:"region" binding:"required"`
	DurationDays int    `json:"duration_days"`
	PeopleCount  int    `json:"people_count" binding:"omitempty,min=1,max=50"`
	PeopleGroup  string `json:"people_group" binding:"omitempty,oneof=1 2 3-4 5+"`
}

type CalculateResponse struct {
	Price           int    `json:"price"`
	TotalPrice      int    `json:"total_price"`
	PeopleCount     int    `json:"people_count"`
	PeopleGroup     string `json:"people_group"`
	DiscountPercent int    `json:"discount_percent"`
	Region          string `json:"region"`
	Message         string `json:"message"`
	From            bool   `json:"from"`
}

type ApplicationRequest struct {
	FullName     string `json:"full_name" binding:"required,min=2,max=255"`
	Phone        string `json:"phone" binding:"required,min=10,max=20"`
	Email        string `json:"email" binding:"omitempty,email,max=255"`
	ServiceType  string `json:"service_type" binding:"required,oneof=temporary permanent"`
	Region       string `json:"region" binding:"omitempty,max=255"`
	DurationDays *int   `json:"duration_days" binding:"omitempty,min=0,max=3650"`
	Message      string `json:"message" binding:"omitempty,max=2000"`
	Consent      bool   `json:"consent" binding:"required"`
	// Honeypot: скрытое поле, людьми не заполняется. Непустое значение = бот.
	Website string `json:"website" binding:"omitempty,max=255"`
	// Источник лида (header, hero, quiz, sticky…)
	Source string `json:"source" binding:"omitempty,max=100"`
	// Сколько человек оформляется (селектор количества)
	PeopleCount int    `json:"people_count" binding:"omitempty,min=1,max=50"`
	PeopleGroup string `json:"people_group" binding:"omitempty,oneof=1 2 3-4 5+"`
}

type StatusUpdateRequest struct {
	Status string `json:"status" binding:"required,oneof=new in_progress done"`
}

type HealthResponse struct {
	Status string `json:"status"`
}
