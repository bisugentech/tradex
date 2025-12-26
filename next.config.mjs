/** @type {import('next').NextConfig} */
const nextConfig = {
  // output: 'export', // ✅ This creates the 'out' folder (dist)
  images: {
    unoptimized: true, // ✅ Required for static export
    domains: ["images.unsplash.com"], 
  },
};

export default nextConfig;