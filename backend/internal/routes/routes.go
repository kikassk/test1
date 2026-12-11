package routes

import (
	"registration-backend/internal/handlers"

	"github.com/gin-gonic/gin"
)

func Setup(r *gin.Engine, h *handlers.Handler) {
	// Health check
	r.GET("/api/health", h.Health)

	// Services
	r.GET("/api/services", h.GetServices)

	// Calculator
	r.POST("/api/calculate", h.Calculate)

	// Applications
	r.POST("/api/application", h.RateLimit(), h.CreateApplication)

	// Public tracking
	r.GET("/api/track", h.Track)

	// Blog
	r.GET("/api/blog", h.GetBlog)
	r.GET("/api/blog/:slug", h.GetPost)

	// Demo payments
	r.POST("/api/pay/demo", h.RateLimit(), h.PayDemo)

	// Admin (protected by X-Admin-Token header)
	admin := r.Group("/api/admin")
	admin.Use(h.AdminAuth())
	{
		admin.GET("/applications", h.ListApplications)
		admin.PATCH("/applications/:id/status", h.UpdateApplicationStatus)
		admin.PATCH("/applications/:id/stage", h.UpdateApplicationStage)

		// Интеграции (Telegram / WhatsApp)
		admin.GET("/integrations", h.GetIntegrations)
		admin.PUT("/integrations", h.UpdateIntegrations)
		admin.POST("/integrations/test", h.TestIntegrations)
	}
}
