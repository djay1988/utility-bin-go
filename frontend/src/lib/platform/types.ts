export type PlatformKind = "desktop" | "web";
export type ToolId = "converters" | "generators" | "crypto" | "json-tools" | "speed-test" | "api-client" | "screen-capture" | "image-compressor";
export interface ProgressEvent { operationId: string; current: number; total: number; message?: string; }

export interface SpeedTestResult { pingMs: number; downloadMbps: number; uploadMbps: number; }
export interface HTTPRequest { method: string; url: string; body: string; }
export interface HTTPResponse { status: number; body: string; }
export interface ImageResult { name: string; originalBytes: number; outputBytes: number; }

export interface PlatformEventMap {
  "time": string;
  "speedtest:progress": ProgressEvent;
  "screencapture:status": string;
  "image-compressor:progress": ProgressEvent;
}

export interface ToolboxServices {
  convert(format: string, input: string): Promise<string>;
  uuid(): Promise<string>;
  randomString(): Promise<string>;
  saveFile(path: string, contents: string): Promise<void>;
  encode(input: string): Promise<string>;
  decode(input: string): Promise<string>;
  cryptoProcess(operation: string, input: string, secret: string, option: string): Promise<string>;
  formatJSON(input: string): Promise<string>;
  runSpeedTest(): Promise<SpeedTestResult>;
  sendHTTPRequest(request: HTTPRequest): Promise<HTTPResponse>;
  startScreenCapture(): Promise<string>;
  stopScreenCapture(): Promise<string>;
  compressImages(names: string[]): Promise<ImageResult[]>;
}

export interface PlatformAdapter {
  readonly kind: PlatformKind;
  readonly services: ToolboxServices;
  copyText(text: string): Promise<void>;
  on<K extends keyof PlatformEventMap>(eventName: K, handler: (payload: PlatformEventMap[K]) => void): () => void;
}
