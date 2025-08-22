// /** @type {import('next').NextConfig} */
// const nextConfig = {
//       images: {
//     domains: ["i.ibb.co","i.ibb.co.com","lh3.googleusercontent.com","ibb.co.com"], // ✅ allow external image host
//   },
// };

// export default nextConfig;

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "i.ibb.co", // ✅ main iBB image CDN
      },
      {
        protocol: "https",
        hostname: "lh3.googleusercontent.com", // ✅ Google profile images
      },
        {
        protocol: "https",
        hostname: "i.ibb.co.com", // ✅ Google profile images
      },
    ],
  },
};

export default nextConfig;


