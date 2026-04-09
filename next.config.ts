/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [], // Add any external domains if needed
    unoptimized: true, // Try this if having optimization issues
  },

  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://www.nbu.edu.ng/:path*",
        permanent: true,
        has: [
          {
            type: "host",
            value: "nbu.edu.ng",
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
