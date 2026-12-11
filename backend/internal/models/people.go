package models

func PeopleGroupMinimum(group string) int {
	switch group {
	case "1":
		return 1
	case "2":
		return 2
	case "3-4":
		return 3
	case "5+":
		return 5
	default:
		return 0
	}
}

func PeopleGroupForCount(count int) string {
	switch {
	case count <= 1:
		return "1"
	case count == 2:
		return "2"
	case count <= 4:
		return "3-4"
	default:
		return "5+"
	}
}
