import type { NextConfig } from "next";

const projectContent = {
  design: ["./app/designProjects/_content/*.md"],
  programming: ["./app/programmingProjects/_content/*.md"],
  hci: ["./app/hciProjects/_content/*.md"],
};

const nextConfig: NextConfig = {
  outputFileTracingIncludes: {
    "/designProjects": projectContent.design,
    "/designProjects/*": projectContent.design,
    "/programmingProjects": projectContent.programming,
    "/programmingProjects/*": projectContent.programming,
    "/hciProjects": projectContent.hci,
    "/hciProjects/*": projectContent.hci,
    "/sitemap.xml": Object.values(projectContent).flat(),
  },
  async headers() {
    return [
      {
        // These filenames are content hashes; changed files have new URLs.
        source: "/fonts/:family(noto-sans-tc|geist-mono)/:hash([a-f0-9]{16}).woff2",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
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
      new URL('https://raw.githubusercontent.com/fengyenchia/tiger-camera/main/assets/showcase/tiger-camera.png'),
    ],
  },
};

export default nextConfig;
