/** @type {import('next').NextConfig} */
const next_config = {
  reactStrictMode: true,
  images: {
    formats: ['image/avif', 'image/webp']
  },
  experimental: {
    optimizePackageImports: ['lucide-react', 'motion']
  }
};

export default next_config;
