package services

type JSONService struct{}

// TODO: implement JSON formatting and validation.
func (*JSONService) Format(input string) string {
	return "{\n  \"message\": \"JSON preview placeholder\"\n}"
}
