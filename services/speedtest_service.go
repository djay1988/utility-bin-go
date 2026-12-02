package services

import "github.com/wailsapp/wails/v3/pkg/application"

type SpeedTestResult struct {
	PingMs       int     `json:"pingMs"`
	DownloadMbps float64 `json:"downloadMbps"`
	UploadMbps   float64 `json:"uploadMbps"`
}

type SpeedTestService struct{}

// TODO: implement the speed test and progress events.
func (*SpeedTestService) Run() SpeedTestResult {
	result := SpeedTestResult{PingMs: 18, DownloadMbps: 92.4, UploadMbps: 24.1}
	if app := application.Get(); app != nil {
		app.Event.Emit("speedtest:progress", ProgressEvent{OperationID: "placeholder", Current: 1, Total: 1, Message: "Sample speed test complete"})
	}
	return result
}
