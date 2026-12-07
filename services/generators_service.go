package services

import (
	"encoding/base64"
	"os"
)

type GeneratorsService struct{}

// TODO: implement UUID generation.
func (*GeneratorsService) UUID() string { return "00000000-0000-4000-8000-000000000000" }

// TODO: implement configurable random string generation.
func (*GeneratorsService) RandomString() string { return "sample-random-string" }

// SaveFile writes encoded file contents to a path selected by the user.
func (*GeneratorsService) SaveFile(path string, contents string) error {
	data, err := base64.StdEncoding.DecodeString(contents)
	if err != nil {
		return err
	}
	return os.WriteFile(path, data, 0o600)
}
