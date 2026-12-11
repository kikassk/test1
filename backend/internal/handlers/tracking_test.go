package handlers

import (
	"encoding/base64"
	"encoding/hex"
	"testing"
)

func TestGenerateTrackingTokenStoresOnlyHash(t *testing.T) {
	token, storedHash, err := generateTrackingToken()
	if err != nil {
		t.Fatalf("generateTrackingToken() error = %v", err)
	}
	if len(token) != 43 {
		t.Fatalf("token length = %d, want 43", len(token))
	}
	if _, err := base64.RawURLEncoding.Strict().DecodeString(token); err != nil {
		t.Fatalf("token is not base64url: %v", err)
	}
	if len(storedHash) != 64 {
		t.Fatalf("hash length = %d, want 64", len(storedHash))
	}
	if _, err := hex.DecodeString(storedHash); err != nil {
		t.Fatalf("hash is not hexadecimal: %v", err)
	}
	if token == storedHash {
		t.Fatal("stored hash must not equal the original token")
	}

	gotHash, err := trackingTokenHash(token)
	if err != nil {
		t.Fatalf("trackingTokenHash() error = %v", err)
	}
	if gotHash != storedHash {
		t.Fatal("trackingTokenHash() does not match stored hash")
	}
}

func TestTrackingTokenHashRejectsInvalidTokens(t *testing.T) {
	for _, token := range []string{"", "123", "not-a-token", base64.RawURLEncoding.EncodeToString(make([]byte, 31))} {
		if _, err := trackingTokenHash(token); err == nil {
			t.Errorf("trackingTokenHash(%q) succeeded, want error", token)
		}
	}
}
