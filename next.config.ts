import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
    logging: {
        incomingRequests: false,
    }
};

export default nextConfig;
