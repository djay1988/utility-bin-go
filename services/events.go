package services

// ProgressEvent is the shared payload for placeholder progress events.
type ProgressEvent struct {
	OperationID string `json:"operationId"`
	Current     int    `json:"current"`
	Total       int    `json:"total"`
	Message     string `json:"message,omitempty"`
}
