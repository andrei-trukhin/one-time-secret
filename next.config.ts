import type {NextConfig} from "next";
import {version} from './package.json';


const nextConfig: NextConfig = {
  /* config options here */
    logging: {
        incomingRequests: false,
    },
    compiler: {
        removeConsole: process.env.NODE_ENV === 'production',
    },
    env: {
        NEXT_PUBLIC_APP_VERSION: version,
    }
};

export default nextConfig;
