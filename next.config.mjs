/** @type {import('next').NextConfig} */
const nextConfig = {
  async redirects() {
    const photo = "/projects/portfolio/commercial-brand-installations/commercial-brand-installations-09.jpeg";
    return [{ source: photo + "-8", destination: photo, permanent: true }];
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
