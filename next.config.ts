import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // 게시글 이미지(GIF 최대 20MB) 업로드 요청이 proxy를 통과하며 잘리지 않도록 상향
    proxyClientMaxBodySize: "25mb",
  },
  cacheComponents: true,
  partialPrefetching: true,
  images: {
    // 공개 글이 비공개로 전환될 때의 브라우저·최적화 캐시 잔존을 줄이기 위해 60초로 단축
    minimumCacheTTL: 60,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "onikenqjanvzmooucjiy.supabase.co",
        port: "",
        pathname: "/storage/v1/object/public/**",
      },
      {
        protocol: "https",
        hostname: "onikenqjanvzmooucjiy.supabase.co",
        port: "",
        pathname: "/storage/v1/object/sign/**",
      },
    ],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
