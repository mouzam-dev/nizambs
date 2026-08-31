/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // Emits .next/standalone — a self-contained server with only the traced
  // node_modules it actually needs. Required for the Fly container.
  output: 'standalone',
  images: { formats: ['image/avif', 'image/webp'] },
  poweredByHeader: false,

  async redirects() {
    return [
      // www.nizambs.com is canonical (see site.url); send the apex there so
      // search engines don't split ranking signals across two hostnames.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'nizambs.com' }],
        destination: 'https://www.nizambs.com/:path*',
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
