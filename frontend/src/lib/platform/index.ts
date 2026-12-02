import { desktopPlatform } from "./desktop";
import { webPlatform } from "./web";
import type { PlatformAdapter } from "./types";
const isWeb = import.meta.env.VITE_PLATFORM === "web";
export const platform: PlatformAdapter = isWeb ? webPlatform : desktopPlatform;
export * from "./types";
