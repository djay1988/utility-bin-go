package services

type GeneratorsService struct{}

// TODO: implement UUID generation.
func (*GeneratorsService) UUID() string { return "00000000-0000-4000-8000-000000000000" }

// TODO: implement configurable random string generation.
func (*GeneratorsService) RandomString() string { return "sample-random-string" }
