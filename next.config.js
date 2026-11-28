/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: {
    remotePatterns: [{ protocol: "https", hostname: "images.unsplash.com" }],
  },
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.goosebumpsultimate.com" }],
        destination: "https://goosebumpsultimate.com/:path*",
        permanent: true,
      },
    ];
  },
};

module.exports = nextConfig;
