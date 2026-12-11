package handlers

import "testing"

func TestFamilyTotal(t *testing.T) {
	tests := []struct {
		name             string
		pricePerPerson   int
		peopleCount      int
		wantTotal        int
		wantDiscountRate int
	}{
		{name: "one person", pricePerPerson: 1000, peopleCount: 1, wantTotal: 1000},
		{name: "two people are a family and get 20%", pricePerPerson: 1000, peopleCount: 2, wantTotal: 1600, wantDiscountRate: 20},
		{name: "four people get 20%", pricePerPerson: 1000, peopleCount: 4, wantTotal: 3200, wantDiscountRate: 20},
		{name: "three-person minimum for 3-4 group", pricePerPerson: 100000, peopleCount: 3, wantTotal: 240000, wantDiscountRate: 20},
		{name: "five-person minimum for 5+ group", pricePerPerson: 100000, peopleCount: 5, wantTotal: 400000, wantDiscountRate: 20},
		{name: "omitted count defaults to one", pricePerPerson: 1000, wantTotal: 1000},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			gotTotal, gotDiscountRate := familyTotal(tt.pricePerPerson, tt.peopleCount)
			if gotTotal != tt.wantTotal {
				t.Errorf("familyTotal() total = %d, want %d", gotTotal, tt.wantTotal)
			}
			if gotDiscountRate != tt.wantDiscountRate {
				t.Errorf("familyTotal() discount = %d, want %d", gotDiscountRate, tt.wantDiscountRate)
			}
		})
	}
}
