import type { PlatformAdapter } from "./types";

export const webPlatform: PlatformAdapter = {
  kind: "web",
  services: {
    convert: async () => "Conversion preview placeholder",
    uuid: async () => "00000000-0000-4000-8000-000000000000",
    randomString: async () => "sample-random-string",
    saveFile: async () => { throw new Error("Native file saving is unavailable in web mode."); },
    encode: async () => "encoded-output-placeholder",
    decode: async () => "decoded-output-placeholder",
    cryptoProcess: async (operation) => `${operation} output placeholder — backend implementation pending.`,
    formatJSON: async () => "{\n  \"message\": \"JSON preview placeholder\"\n}",
    runSpeedTest: async () => ({ pingMs: 18, downloadMbps: 92.4, uploadMbps: 24.1 }),
    sendHTTPRequest: async () => ({ status: 200, body: "HTTP response placeholder" }),
    startScreenCapture: async () => "Capture start placeholder",
    stopScreenCapture: async () => "Capture stop placeholder",
    compressImages: async (names) => names.map((name) => ({ name, originalBytes: 1000, outputBytes: 650 })),
  },
  copyText: (text) => navigator.clipboard.writeText(text),
  on<K extends keyof import("./types").PlatformEventMap>(_eventName: K, _handler: (payload: import("./types").PlatformEventMap[K]) => void) {
    return () => {};
  },
};
