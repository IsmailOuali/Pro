import type {NextConfig} from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  images: {unoptimized: true},
  reactStrictMode: true,
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: false,
  },
  transpilePackages: ['motion'],
  devIndicators: false,
};

export default nextConfig;
