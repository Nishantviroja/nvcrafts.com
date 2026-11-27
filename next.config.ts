import type { NextConfig } from 'next';

// Static site (output: export) — can be hosted anywhere (Amplify, Firebase Hosting, Vercel, any static host).
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
  trailingSlash: true,
};

export default nextConfig;
