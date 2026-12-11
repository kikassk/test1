package handlers

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"net/url"
	"os"
	"strings"
	"testing"
	"time"

	"registration-backend/internal/database"

	"github.com/gin-gonic/gin"
	"github.com/jmoiron/sqlx"
	_ "github.com/lib/pq"
)

func TestCreateAndTrackApplication(t *testing.T) {
	dsn := os.Getenv("TEST_DATABASE_URL")
	if dsn == "" {
		t.Skip("TEST_DATABASE_URL is not set")
	}

	baseDB, err := sqlx.Connect("postgres", dsn)
	if err != nil {
		t.Fatal("connect to isolated test database:", err)
	}

	schema := fmt.Sprintf("tracking_test_%d_%d", os.Getpid(), time.Now().UnixNano())
	if _, err := baseDB.Exec("CREATE SCHEMA " + schema); err != nil {
		baseDB.Close()
		t.Fatal("create isolated test schema:", err)
	}

	parsedDSN, err := url.Parse(dsn)
	if err != nil || (parsedDSN.Scheme != "postgres" && parsedDSN.Scheme != "postgresql") {
		_, _ = baseDB.Exec("DROP SCHEMA " + schema + " CASCADE")
		baseDB.Close()
		t.Fatal("TEST_DATABASE_URL must be a PostgreSQL URL")
	}
	query := parsedDSN.Query()
	query.Set("options", "-c search_path="+schema)
	parsedDSN.RawQuery = query.Encode()
	testDB, err := sqlx.Connect("postgres", parsedDSN.String())
	if err != nil {
		_, _ = baseDB.Exec("DROP SCHEMA " + schema + " CASCADE")
		baseDB.Close()
		t.Fatal("connect to isolated test schema:", err)
	}
	t.Cleanup(func() {
		_ = testDB.Close()
		if _, err := baseDB.Exec("DROP SCHEMA " + schema + " CASCADE"); err != nil {
			t.Errorf("drop isolated test schema: %v", err)
		}
		_ = baseDB.Close()
	})

	if err := database.Migrate(testDB); err != nil {
		t.Fatal("run migrations in isolated test schema:", err)
	}

	gin.SetMode(gin.TestMode)
	router := gin.New()
	handler := NewHandler(testDB)
	router.POST("/api/application", handler.CreateApplication)
	router.GET("/api/track", handler.Track)

	payload := `{"full_name":"Test User","phone":"+79991234567","service_type":"temporary","region":"Москва","consent":true}`
	createRequest := httptest.NewRequest(http.MethodPost, "/api/application", strings.NewReader(payload))
	createRequest.Header.Set("Content-Type", "application/json")
	createResponse := httptest.NewRecorder()
	router.ServeHTTP(createResponse, createRequest)
	if createResponse.Code != http.StatusCreated {
		t.Fatalf("create status = %d, want %d", createResponse.Code, http.StatusCreated)
	}

	var created struct {
		ID            int    `json:"id"`
		TrackingToken string `json:"tracking_token"`
	}
	if err := json.Unmarshal(createResponse.Body.Bytes(), &created); err != nil {
		t.Fatal("decode create response:", err)
	}
	if created.ID < 1 || created.TrackingToken == "" {
		t.Fatal("create response lacks the application ID or tracking token")
	}

	expectedHash, err := trackingTokenHash(created.TrackingToken)
	if err != nil {
		t.Fatal("hash returned tracking token:", err)
	}
	var storedHash string
	if err := testDB.Get(&storedHash, "SELECT tracking_token_hash FROM applications WHERE id = $1", created.ID); err != nil {
		t.Fatal("read stored tracking hash:", err)
	}
	if storedHash != expectedHash || storedHash == created.TrackingToken {
		t.Fatal("database must store only the tracking token hash")
	}

	trackRequest := httptest.NewRequest(http.MethodGet, "/api/track", nil)
	trackRequest.Header.Set("X-Tracking-Token", created.TrackingToken)
	trackResponse := httptest.NewRecorder()
	router.ServeHTTP(trackResponse, trackRequest)
	if trackResponse.Code != http.StatusOK {
		t.Fatalf("track status = %d, want %d", trackResponse.Code, http.StatusOK)
	}

	legacyRequest := httptest.NewRequest(http.MethodGet, fmt.Sprintf("/api/track/%d", created.ID), nil)
	legacyResponse := httptest.NewRecorder()
	router.ServeHTTP(legacyResponse, legacyRequest)
	if legacyResponse.Code != http.StatusNotFound {
		t.Fatalf("legacy numeric tracker status = %d, want %d", legacyResponse.Code, http.StatusNotFound)
	}
}
