import { COOKIE_ENDPOINTS } from "@/shared/config/api.config";
import { NavigatorWithConnection } from "../types";

const collectClientInfo = (token?: string) => ({
  country: navigator.language.split("-")[1] || "unknown",
  language: navigator.language,
  userAgent: navigator.userAgent,
  platform: navigator.platform,
  timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  timezoneOffset: new Date().getTimezoneOffset(),
  localTime: new Date().toISOString(),
  referer: document.referrer || "none",
  screenResolution: `${window.screen.width}x${window.screen.height}`,
  viewportSize: `${window.innerWidth}x${window.innerHeight}`,
  deviceType: /Mobi|Android/i.test(navigator.userAgent) ? "mobile" : "desktop",
  cookieEnabled: navigator.cookieEnabled,
  online: navigator.onLine,
  languagePreferences: navigator.languages,
  connectionType:
    (navigator as NavigatorWithConnection).connection?.effectiveType ||
    "unknown",
  token,
});

export const sendClientInfo = async (token?: string) => {
  try {
    if (typeof window === "undefined" || typeof navigator === "undefined") {
      return null;
    }

    const response = await fetch(COOKIE_ENDPOINTS.SET, {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(collectClientInfo(token)),
    });

    if (!response.ok) {
      throw new Error(`Failed to set cookie: ${response.statusText}`);
    }

    const result = await response.json();
    console.log("Cookie set response:", result);
    return result;
  } catch (error) {
    console.error("Failed to send cookie data:", error);
  }
};
