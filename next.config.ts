import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";
const apiUrl = process.env.NEXT_PUBLIC_BASEURL;

// connect-src must be an origin, never `${apiUrl}/api/v1`: a CSP source with a
// path but no trailing slash only matches that exact path, so every request
// below the API base path (e.g. /api/v1/meals) would be blocked.
const apiOrigin = (() => {
  if (!apiUrl) return null;
  try {
    return new URL(apiUrl).origin;
  } catch {
    return null;
  }
})();

// Allow a locally running API during `next dev` so switching
// NEXT_PUBLIC_BASEURL between local and deployed does not break the page.
const devApiOrigins = isDev ? " http://localhost:* http://127.0.0.1:*" : "";

// Next.js injects inline bootstrap scripts and inline styles, so
// 'unsafe-inline' is required unless a nonce-based setup is used. 'unsafe-eval'
// is only needed by the dev server's hot reloading.
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https: http://localhost:*",
  "font-src 'self' data:",
  `connect-src 'self'${apiOrigin ? ` ${apiOrigin}` : ""}${devApiOrigins}${isDev ? " ws: wss:" : ""}`,
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "http",
        hostname: "localhost",
        port: "4000",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "res.cloudinary.com",
        pathname: "/dccynnfbi/image/upload/**",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: contentSecurityPolicy },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "X-Frame-Options", value: "DENY" },
        ],
      },
    ];
  },
};

export default nextConfig;
