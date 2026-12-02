package services

import "github.com/wailsapp/wails/v3/pkg/application"

type ScreenCaptureService struct{}

// TODO: implement screen capture startup.
func (*ScreenCaptureService) Start() string {
	message := "Capture start placeholder"
	if app := application.Get(); app != nil {
		app.Event.Emit("screencapture:status", message)
	}
	return message
}

// TODO: implement screen capture shutdown.
func (*ScreenCaptureService) Stop() string {
	message := "Capture stop placeholder"
	if app := application.Get(); app != nil {
		app.Event.Emit("screencapture:status", message)
	}
	return message
}
