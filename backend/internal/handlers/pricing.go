package handlers

func familyTotal(pricePerPerson, peopleCount int) (totalPrice, discountPercent int) {
	if peopleCount < 1 {
		peopleCount = 1
	}

	subtotal := pricePerPerson * peopleCount
	// Семья — это два и более человек: скидка 20% (логика референса)
	if peopleCount >= 2 {
		discountPercent = 20
	}

	totalPrice = (subtotal*(100-discountPercent) + 50) / 100
	return totalPrice, discountPercent
}
