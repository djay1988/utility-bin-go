import { Clipboard, Events } from "@wailsio/runtime";
import * as BoundServices from "../../../bindings/changeme/services/index.js";
import * as BoundEvents from "../../../bindings/events/index.js";
import type { PlatformAdapter, PlatformEventMap } from "./types";

export const desktopPlatform: PlatformAdapter = {
  kind: "desktop",
  services: {
    convert: (format, input) => BoundServices.ConvertersService.Convert(format, input),
    uuid: () => BoundServices.GeneratorsService.UUID(),
    randomString: () => BoundServices.GeneratorsService.RandomString(),
    saveFile: (path, contents) => BoundServices.GeneratorsService.SaveFile(path, contents),
    encode: (input) => BoundServices.CryptoService.Encode(input),
    decode: (input) => BoundServices.CryptoService.Decode(input),
    cryptoProcess: (operation, input, secret, option) => BoundServices.CryptoService.Process(operation, input, secret, option),
    formatJSON: (input) => BoundServices.JSONService.Format(input),
    runSpeedTest: () => BoundServices.SpeedTestService.Run(),
    sendHTTPRequest: (request) => BoundServices.HTTPClientService.Send(request),
    startScreenCapture: () => BoundServices.ScreenCaptureService.Start(),
    stopScreenCapture: () => BoundServices.ScreenCaptureService.Stop(),
    compressImages: async (names) => (await BoundServices.ImageCompressorService.Compress(names)) ?? [],
  },
  copyText: (text) => Clipboard.SetText(text),
  on<K extends keyof PlatformEventMap>(eventName: K, handler: (payload: PlatformEventMap[K]) => void) {
    const eventNames: Record<keyof PlatformEventMap, string> = {
      "time": BoundEvents.Time,
      "speedtest:progress": BoundEvents.SpeedtestProgress,
      "screencapture:status": BoundEvents.ScreencaptureStatus,
      "image-compressor:progress": BoundEvents.ImageCompressorProgress,
    };
    return Events.On(eventNames[eventName], (event) => handler(event.data as PlatformEventMap[K]));
  },
};
