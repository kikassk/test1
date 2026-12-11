package main

import (
	"log"
	"os"
	"strings"
	"time"

	"registration-backend/internal/database"
	"registration-backend/internal/handlers"
	"registration-backend/internal/routes"
	"registration-backend/internal/security"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/joho/godotenv"
)

func main() {
	// Try loading .env from project root (useful for local development)
	if err := godotenv.Load(); err != nil {
		if err := godotenv.Load("../.env"); err != nil {
			log.Println("No .env file found, using environment variables")
		}
	}

	if err := security.ValidateAdminToken(os.Getenv("ADMIN_TOKEN")); err != nil {
		log.Fatalf("Invalid admin configuration: %v", err)
	}

	if os.Getenv("ENV") == "production" {
		gin.SetMode(gin.ReleaseMode)
	}

	db, err := database.Connect()
	if err != nil {
		log.Fatalf("Failed to connect to database: %v", err)
	}
	defer db.Close()

	if err := database.Migrate(db); err != nil {
		log.Fatalf("Failed to run migrations: %v", err)
	}

	if err := database.Seed(db); err != nil {
		log.Fatalf("Failed to seed data: %v", err)
	}

	if err := database.EnsureSettings(db); err != nil {
		log.Fatalf("Failed to ensure settings table: %v", err)
	}

	r := gin.Default()

	// Доверенные прокси: X-Forwarded-For берём во внимание только от них.
	// По умолчанию — localhost и приватная подсеть Docker (nginx).
	// Клиент, пришедший напрямую (публичный IP), подделать XFF не сможет —
	// это закрывает обход rate-limit по IP.
	trusted := os.Getenv("TRUSTED_PROXIES")
	if trusted == "" {
		trusted = "127.0.0.1,::1,172.16.0.0/12,10.0.0.0/8"
	}
	trustedList := strings.Split(trusted, ",")
	for i := range trustedList {
		trustedList[i] = strings.TrimSpace(trustedList[i])
	}
	if err := r.SetTrustedProxies(trustedList); err != nil {
		log.Fatalf("Invalid TRUSTED_PROXIES: %v", err)
	}

	// CORS: список разрешённых origin задаётся через env (через запятую),
	// по умолчанию — локальная разработка. 127.0.0.1 и [::1] включены:
	// браузер может открыть сайт и так, и так, иначе POST-запросы получат 403.
	origins := os.Getenv("CORS_ORIGINS")
	if origins == "" {
		origins = "http://localhost:3000,http://127.0.0.1:3000,http://localhost:5173,http://127.0.0.1:5173"
	}
	allowOrigins := strings.Split(origins, ",")
	for i := range allowOrigins {
		allowOrigins[i] = strings.TrimSpace(allowOrigins[i])
	}

	r.Use(cors.New(cors.Config{
		AllowOrigins:     allowOrigins,
		AllowMethods:     []string{"GET", "POST", "PUT", "PATCH", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Accept", "Authorization", "X-Admin-Token", "X-Tracking-Token"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: false,
		MaxAge:           12 * time.Hour,
	}))

	h := handlers.NewHandler(db)
	routes.Setup(r, h)

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	log.Printf("Server starting on port %s", port)
	if err := r.Run(":" + port); err != nil {
		log.Fatalf("Failed to start server: %v", err)
	}
}
