package services

type ConvertersService struct{}

// TODO: implement real format conversion.
func (*ConvertersService) Convert(format string, input string) string {
	return `{"format":"` + format + `","output":"Conversion preview placeholder"}`
}
