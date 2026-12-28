const adminPath = (
  process.env.NEXT_PUBLIC_ADMIN_PATH || "/portal-samin-99"
).replace(/\/+$/, "");

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "i.ibb.co.com",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "ibb.co",
        pathname: "/**",
      },
    ],
  },
  async headers() {
    const noIndexHeader = [
      {
        key: "X-Robots-Tag",
        value: "noindex, nofollow, noarchive, nosnippet",
      },
    ];
    return [
      {
        source: adminPath,
        headers: noIndexHeader,
      },
      {
        source: `${adminPath}/:path*`,
        headers: noIndexHeader,
      },
      {
        source: "/api/:path*",
        headers: noIndexHeader,
      },
    ];
  },
};

export default nextConfig;
