/** @type {import('next').NextConfig} */

const wpHost = process.env.NEXT_PUBLIC_WP_URL
  ? new URL(process.env.NEXT_PUBLIC_WP_URL).hostname
  : 'cms.zoviant.com';

const nextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: wpHost,
        pathname: '/wp-content/uploads/**',
      },
      {
        protocol: 'https',
        hostname: 'www.zoviant.com',
        pathname: '/wp-content/uploads/**',
      },
    ],
  },
};

export default nextConfig;
