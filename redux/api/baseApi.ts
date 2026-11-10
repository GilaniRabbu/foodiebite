/* eslint-disable */
import {
  createApi,
  fetchBaseQuery,
  BaseQueryFn,
  FetchArgs,
  FetchBaseQueryError,
} from "@reduxjs/toolkit/query/react";
import { clearAccessToken, clearLegacyStoredTokens, getAccessToken } from "@/lib/authToken";
import { refreshAccessToken } from "@/lib/authSession";
import { removeUser } from "../slice/authSlice";

const baseQuery = fetchBaseQuery({
  baseUrl: process.env.NEXT_PUBLIC_BASEURL,
  prepareHeaders: (headers: Headers) => {
    // The access token lives in memory only (see lib/authToken.ts); the
    // refresh token travels as an httpOnly cookie, never as a header.
    const accessToken = getAccessToken();

    headers.set("accept", "application/json");
    if (accessToken) {
      headers.set("authorization", `Bearer ${accessToken}`);
    }
    return headers;
  },
  credentials: "include", // ensures cookies are sent with requests
});

const isAuthRequest = (args: string | FetchArgs): boolean => {
  const url = typeof args === "string" ? args : args.url;
  return url.includes("/auth/login") || url.includes("/auth/refresh-token");
};

const baseQueryWithRefreshToken: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  if (result.error?.status === 401 && !isAuthRequest(args)) {
    // refreshAccessToken() is single-flight: concurrent 401s share one call.
    const refreshed = await refreshAccessToken();

    if (refreshed) {
      // Retry the original request with the new in-memory token.
      result = await baseQuery(args, api, extraOptions);
    } else {
      cleanupAuthState(api);
    }
  }

  return result;
};

function redirectToLogin() {
  if (typeof window !== "undefined" && window.location.pathname !== "/login") {
    window.location.href = "/login";
  }
}

function cleanupAuthState(api: any) {
  clearAccessToken();
  clearLegacyStoredTokens();

  api.dispatch(removeUser());
  redirectToLogin();
}

export const baseApi = createApi({
  reducerPath: "api",
  baseQuery: baseQueryWithRefreshToken,
  tagTypes: ["Auth", "User", "Meal", "Booking"],
  endpoints: () => ({}),
});
