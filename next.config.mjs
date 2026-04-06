/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    formats: ["image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/doors",
        destination: "/styles",
        permanent: true,
      },
      {
        source: "/doors/brands/:path*",
        destination: "/brands/:path*",
        permanent: true,
      },
      {
        source: "/doors/styles/:path*",
        destination: "/styles/:path*",
        permanent: true,
      },
      {
        source: "/doors/materials/:path*",
        destination: "/materials/:path*",
        permanent: true,
      },
      {
        source: "/brands/cgi",
        destination: "/brands/invicta",
        permanent: true,
      },
      {
        source: "/brands/wayne-dalton",
        destination: "/brands",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
