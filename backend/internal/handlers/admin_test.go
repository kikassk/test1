package handlers

import (
	"net/http"
	"net/http/httptest"
	"testing"

	"github.com/gin-gonic/gin"
)

func TestAdminAuth(t *testing.T) {
	gin.SetMode(gin.TestMode)
	tests := []struct {
		name       string
		configured string
		provided   string
		wantStatus int
	}{
		{name: "missing configuration", configured: "", provided: "any-token", wantStatus: http.StatusServiceUnavailable},
		{name: "wrong token", configured: "0123456789abcdef0123456789abcdef", provided: "fedcba9876543210fedcba9876543210", wantStatus: http.StatusUnauthorized},
		{name: "valid token", configured: "0123456789abcdef0123456789abcdef", provided: "0123456789abcdef0123456789abcdef", wantStatus: http.StatusNoContent},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			t.Setenv("ADMIN_TOKEN", tt.configured)
			router := gin.New()
			router.GET("/protected", NewHandler(nil).AdminAuth(), func(c *gin.Context) {
				c.Status(http.StatusNoContent)
			})

			req := httptest.NewRequest(http.MethodGet, "/protected", nil)
			req.Header.Set("X-Admin-Token", tt.provided)
			res := httptest.NewRecorder()
			router.ServeHTTP(res, req)

			if res.Code != tt.wantStatus {
				t.Fatalf("status = %d, want %d", res.Code, tt.wantStatus)
			}
		})
	}
}
