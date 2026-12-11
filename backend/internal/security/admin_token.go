package security

import (
	"errors"
	"strings"
)

const minimumAdminTokenLength = 32

func ValidateAdminToken(token string) error {
	switch {
	case token == "":
		return errors.New("ADMIN_TOKEN is required")
	case strings.TrimSpace(token) != token:
		return errors.New("ADMIN_TOKEN must not contain surrounding whitespace")
	case strings.EqualFold(token, "change-me-to-a-long-random-string"):
		return errors.New("ADMIN_TOKEN must not use the example placeholder")
	case len(token) < minimumAdminTokenLength:
		return errors.New("ADMIN_TOKEN must be at least 32 bytes")
	default:
		return nil
	}
}
