/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Strict-Transport-Security", value: "max-age=63072000" },
        ],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/work/asda-george", destination: "/work/george-at-asda", permanent: true },
      { source: "/brand", destination: "/#other-work", permanent: false },
      { source: "/motion", destination: "/#other-work", permanent: false },
    ];
  },
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
