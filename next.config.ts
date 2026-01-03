import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "https://www.inertia.run",
        permanent: false,
      },
    ]
  }
};

export default nextConfig;
