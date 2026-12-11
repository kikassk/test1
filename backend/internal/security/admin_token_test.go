package security

import "testing"

func TestValidateAdminToken(t *testing.T) {
	tests := []struct {
		name  string
		token string
		valid bool
	}{
		{name: "empty", token: "", valid: false},
		{name: "example placeholder", token: "change-me-to-a-long-random-string", valid: false},
		{name: "too short", token: "short", valid: false},
		{name: "surrounding whitespace", token: "  0123456789abcdef0123456789abcdef  ", valid: false},
		{name: "long token", token: "0123456789abcdef0123456789abcdef", valid: true},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			err := ValidateAdminToken(tt.token)
			if (err == nil) != tt.valid {
				t.Fatalf("ValidateAdminToken() error = %v, valid = %v", err, tt.valid)
			}
		})
	}
}
