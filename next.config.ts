import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    // Serve installer URLs from the landing page domain, but send the actual
    // download through GitHub's release-asset endpoint so it is counted in the
    // repository's release download total (the number shown by the README badge).
    const releaseBase =
      "https://github.com/Latestinssan/Aartiq/releases/latest/download";
    return [
      {
        source: "/install.sh",
        destination: `${releaseBase}/install.sh`,
        permanent: false,
      },
      {
        source: "/install-linux.sh",
        destination: `${releaseBase}/install-linux.sh`,
        permanent: false,
      },
      {
        source: "/install.ps1",
        destination: `${releaseBase}/install.ps1`,
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/auth",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
        ],
      },
      {
        source: "/auth/:path*",
        headers: [
          {
            key: "Cross-Origin-Opener-Policy",
            value: "same-origin-allow-popups",
          },
        ],
      },
    ];
  },
};

export default nextConfig;
