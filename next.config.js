/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  compiler: {
    styledComponents: true
  },
  // The desk is the home page; /desk stays as an old link (CV, blog). Temporary so it can be undone.
  async redirects() {
    return [{ source: "/desk", destination: "/", permanent: false }];
  }
}

module.exports = nextConfig
