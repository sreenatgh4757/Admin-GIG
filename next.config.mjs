/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      // ... other domains if any ...
      'the-gig-search-bucket.s3.eu-west-2.amazonaws.com',
    ],
  },
};

export default nextConfig;
