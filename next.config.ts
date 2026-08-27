import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "pcudimiucqxjxhhnajoh.supabase.co",
      },
    ],
  },
};

export default nextConfig;