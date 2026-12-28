/**
 * @type {import('next').NextConfig}
 */
const nextConfig = {
  output: 'export',
  experimental: {
    agentUpgrade: 'security',
  },
  compiler: {
    styledComponents: true,
  },
}

module.exports = nextConfig
