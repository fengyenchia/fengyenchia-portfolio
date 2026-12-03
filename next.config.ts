import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // These filenames are content hashes; changed files have new URLs.
        source: "/fonts/:family(noto-sans-tc|geist-mono)/:hash([a-f0-9]{16}).woff2",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async redirects() {
    return [
      { source: "/designProject", destination: "/designProjects", permanent: true },
      { source: "/programmingProject", destination: "/programmingProjects", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'uxrfpzacouohafjxkwmu.supabase.co', // 換成 Supabase 域名
        port: '',
        pathname: '/storage/v1/object/public/**',
      },
    ],
  },
};

export default nextConfig;
