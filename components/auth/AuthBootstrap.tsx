"use client";
import { useEffect, useState, type ReactNode } from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeUser, selectCurrentUser } from "@/redux/slice/authSlice";
import { clearAccessToken, clearLegacyStoredTokens } from "@/lib/authToken";
import { refreshAccessToken } from "@/lib/authSession";
import Loader from "@/components/shared/Loader";

/**
 * Restores the session on app load.
 *
 * The access token is no longer persisted, so after a reload the first thing
 * we do is trade the httpOnly `refreshToken` cookie for a fresh access token.
 * While that request is in flight we render a loader: without it,
 * components/dashboard/shared/DashboardGuard.tsx would see "no user" for a
 * moment and bounce a signed-in visitor to /login.
 *
 * Anonymous visitors are rendered immediately - there is no session to
 * restore and no reason to delay the public pages.
 */
export default function AuthBootstrap({ children }: { children: ReactNode }) {
  const user = useSelector(selectCurrentUser);
  const dispatch = useDispatch();

  const hasPersistedSession = Boolean(user?._id);
  const [isRestoring, setIsRestoring] = useState(hasPersistedSession);

  // Drop tokens left in localStorage by older builds.
  useEffect(() => {
    clearLegacyStoredTokens();
  }, []);

  useEffect(() => {
    if (!hasPersistedSession) return;

    let cancelled = false;

    (async () => {
      const refreshed = await refreshAccessToken();
      if (cancelled) return;

      if (!refreshed) {
        // The refresh cookie is gone or expired: this is not a session.
        clearAccessToken();
        dispatch(removeUser());
      }

      setIsRestoring(false);
    })();

    return () => {
      cancelled = true;
    };
  }, [hasPersistedSession, dispatch]);

  if (isRestoring) return <Loader />;

  return <>{children}</>;
}
