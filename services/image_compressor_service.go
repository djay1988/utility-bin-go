package services

import "github.com/wailsapp/wails/v3/pkg/application"

type ImageResult struct {
	Name          string `json:"name"`
	OriginalBytes int64  `json:"originalBytes"`
	OutputBytes   int64  `json:"outputBytes"`
}

type ImageCompressorService struct{}

// TODO: implement image compression.
func (*ImageCompressorService) Compress(names []string) []ImageResult {
	results := make([]ImageResult, 0, len(names))
	app := application.Get()
	for index, name := range names {
		results = append(results, ImageResult{Name: name, OriginalBytes: 1000, OutputBytes: 650})
		if app != nil {
			app.Event.Emit("image-compressor:progress", ProgressEvent{
				OperationID: "placeholder", Current: index + 1, Total: len(names), Message: "Sample compression progress",
			})
		}
	}
	return results
}
