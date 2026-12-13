/** @type {import('next').NextConfig} */
const nextConfig = {
  // Static HTML export: Netlify serves the `out/` folder (see netlify.toml).
  output: 'export',
  images: {
    unoptimized: true,
  },
}

export default nextConfig
