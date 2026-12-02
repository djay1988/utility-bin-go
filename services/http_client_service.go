package services

type HTTPRequest struct {
	Method string `json:"method"`
	URL    string `json:"url"`
	Body   string `json:"body"`
}

type HTTPResponse struct {
	Status int    `json:"status"`
	Body   string `json:"body"`
}

type HTTPClientService struct{}

// TODO: implement HTTP request execution.
func (*HTTPClientService) Send(request HTTPRequest) HTTPResponse {
	return HTTPResponse{Status: 200, Body: "HTTP response placeholder"}
}
