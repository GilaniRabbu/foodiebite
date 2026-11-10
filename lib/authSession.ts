import { setAccessToken } from "./authToken";

type RefreshSuccess = { accessToken: string; user?: unknown };

/**
 * Calls the backend refresh endpoint using the httpOnly `refreshToken` cookie.
 *
 * The request itself sends no credentials other than the cookie
 * (`credentials: "include"`); the new access token is handed back to the
 * caller and stored in memory.
 */
const requestRefresh = async (): Promise<RefreshSuccess | null> => {
  const baseUrl = process.env.NEXT_PUBLIC_BASEURL;
  if (!baseUrl) return null;

  try {
    const res = await fetch(`${baseUrl}/auth/refresh-token`, {
      method: "POST",
      credentials: "include",
      headers: {
        accept: "application/json",
        "Content-Type": "application/json",
      },
    });

    if (!res.ok) return null;

    const data = await res.json();
    const accessToken = data?.data?.accessToken;

    if (!data?.success || !accessToken) return null;

    setAccessToken(accessToken);
    return { accessToken, user: data?.data?.user };
  } catch {
    return null;
  }
};

let inFlight: Promise<RefreshSuccess | null> | null = null;

/**
 * Refreshes the access token, sharing a single network call between every
 * caller that asks while one is already running. A burst of 401s therefore
 * produces exactly one refresh request.
 */
export const refreshAccessToken = (): Promise<RefreshSuccess | null> => {
  if (!inFlight) {
    inFlight = requestRefresh().finally(() => {
      inFlight = null;
    });
  }
  return inFlight;
};
