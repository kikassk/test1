package handlers

import (
	"crypto/rand"
	"crypto/sha256"
	"encoding/base64"
	"encoding/hex"
	"errors"
)

const trackingTokenBytes = 32

func generateTrackingToken() (string, string, error) {
	secret := make([]byte, trackingTokenBytes)
	if _, err := rand.Read(secret); err != nil {
		return "", "", err
	}

	hash := sha256.Sum256(secret)
	return base64.RawURLEncoding.EncodeToString(secret), hex.EncodeToString(hash[:]), nil
}

func trackingTokenHash(token string) (string, error) {
	secret, err := base64.RawURLEncoding.Strict().DecodeString(token)
	if err != nil || len(secret) != trackingTokenBytes {
		return "", errors.New("invalid tracking token")
	}
	if base64.RawURLEncoding.EncodeToString(secret) != token {
		return "", errors.New("invalid tracking token")
	}

	hash := sha256.Sum256(secret)
	return hex.EncodeToString(hash[:]), nil
}
