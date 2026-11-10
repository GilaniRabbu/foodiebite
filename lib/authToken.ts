/**
 * In-memory access token store.
 *
 * The access token is deliberately NOT persisted (no localStorage, no
 * sessionStorage, no readable cookie): keeping it in a module-level variable
 * means an XSS payload cannot read it from storage, and a page reload drops
 * it. The session is restored from the httpOnly `refreshToken` cookie by
 * lib/authSession.ts.
 *
 * Module state is per browser tab, which is fine because each tab restores its
 * own session from the shared refresh cookie.
 */
let accessToken: string | null = null;

export const getAccessToken = (): string | null => accessToken;

export const setAccessToken = (token: string | null): void => {
  accessToken = token;
};

export const clearAccessToken = (): void => {
  accessToken = null;
};

/**
 * Removes tokens left behind by older builds that stored them in
 * localStorage. Safe to call on every load and on a server render.
 */
export const clearLegacyStoredTokens = (): void => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem("accessToken");
    window.localStorage.removeItem("refreshToken");
  } catch {
    // storage can be unavailable (private mode, disabled cookies)
  }
};
