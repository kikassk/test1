package models

import "testing"

func TestPeopleGroupMinimum(t *testing.T) {
	tests := []struct {
		group string
		want  int
	}{
		{group: "1", want: 1},
		{group: "2", want: 2},
		{group: "3-4", want: 3},
		{group: "5+", want: 5},
		{group: "invalid", want: 0},
	}

	for _, tt := range tests {
		t.Run(tt.group, func(t *testing.T) {
			if got := PeopleGroupMinimum(tt.group); got != tt.want {
				t.Errorf("PeopleGroupMinimum(%q) = %d, want %d", tt.group, got, tt.want)
			}
		})
	}
}

func TestPeopleGroupForCount(t *testing.T) {
	tests := []struct {
		count int
		want  string
	}{
		{count: 1, want: "1"},
		{count: 2, want: "2"},
		{count: 3, want: "3-4"},
		{count: 4, want: "3-4"},
		{count: 5, want: "5+"},
		{count: 12, want: "5+"},
	}

	for _, tt := range tests {
		t.Run(tt.want, func(t *testing.T) {
			if got := PeopleGroupForCount(tt.count); got != tt.want {
				t.Errorf("PeopleGroupForCount(%d) = %q, want %q", tt.count, got, tt.want)
			}
		})
	}
}
