import { portfolioRedirects, turkishServices } from "./lib/portfolio-redirects.mjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    return [
      ...portfolioRedirects,
      ...Object.entries(turkishServices).flatMap(([source, path]) =>
        [source, "/tr" + source].map(from => ({ source: from, destination: "/tr" + path, permanent: true })))
    ];
  },
  async headers() {
    return [{ source: "/review.html", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com"
      }
    ]
  }
};

export default nextConfig;
