import { PHASE_DEVELOPMENT_SERVER } from 'next/constants.js';

/** @type {import('next').NextConfig} */
export default function nextConfig(phase) {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  return {
    poweredByHeader: false,
    // Keep dev (.next) and local prod builds (.next-prod) isolated so they never corrupt each other
    distDir: process.env.VERCEL ? '.next' : isDev ? '.next' : '.next-prod',
    images: {
      unoptimized: true
    },
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: [
            { key: 'X-Content-Type-Options', value: 'nosniff' },
            { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
            { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
            { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' }
          ]
        }
      ];
    },
    webpack: (config, { dev }) => {
      // Prevent Windows PackFileCacheStrategy ENOENT rename errors & stale chunk corruption in dev
      if (dev) {
        config.cache = { type: 'memory' };
      }
      return config;
    }
  };
}
