export const MUSICKIT_TOKEN_URL = "https://js-cdn.music.apple.com/musickit/v3/musickit.js";

// MusicKit developer token shared by every install, so users only have to
// sign in with Apple Music. Apple caps these at six months: this one expires
// 2027-05-29. Re-sign it with the MusicKit key (see README) and release a new
// version before then.
export const DEFAULT_DEVELOPER_TOKEN =
  "eyJhbGciOiJFUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6IkQ5QzJHNEE3NTYifQ.eyJpc3MiOiI5UkFUVkNMSzRZIiwiZXhwIjoxODExNjk0ODYxLCJpYXQiOjE3OTU5MTc4NjF9.BetEzGMm8lmxhfKa4-lEMmjJAGsJXATvdZi7f113UvUPyTYKm1t5awPrfZD7zdhdzIJ0Iqn4F718JYNSKx6H7A";

// Seconds since the epoch at which a developer token expires, or undefined if
// it isn't a readable JWT.
const tokenExpiry = (token: string): number | undefined => {
  try {
    const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
    const exp = JSON.parse(atob(payload)).exp;
    return typeof exp === "number" ? exp : undefined;
  } catch {
    return undefined;
  }
};

export const isTokenExpired = (token: string): boolean => {
  const exp = tokenExpiry(token);
  return exp !== undefined && exp * 1000 <= Date.now();
};

type UiCheckLoginType = {
  type: "check-login";
};
type UiLoginType = {
  type: "login";
  userToken: string;
};
type UiLogoutType = {
  type: "logout";
};
type UiSetKeysType = {
  type: "set-keys";
  developerToken: string;
  appName: string;
  appBuild: string;
};

export type UiMessageType =
  | UiCheckLoginType
  | UiLoginType
  | UiLogoutType
  | UiSetKeysType;

type LoginType = {
  type: "login";
};

type InfoType = {
  type: "info";
  origin: string;
  pluginId: string;
  // The token MusicKit is configured with: the user's own, or the default.
  developerToken: string;
  // The token the user entered, or "" when they use the default.
  customDeveloperToken: string;
  appName: string;
  appBuild: string;
};

export type MessageType = LoginType | InfoType;
