// Vercel fills this in at build time, and it follows a custom domain once one is added.
const domain = process.env.VERCEL_PROJECT_PRODUCTION_URL || 'jrk-portfolio.vercel.app'

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  env: { SITE_URL: `https://${domain}` },
  async headers() {
    return [
      {
        // The dashboard shows submitters' contact details: no framing, no indexing.
        source: '/dashboard',
        headers: [
          { key: 'X-Frame-Options', value: 'DENY' },
          { key: 'X-Robots-Tag', value: 'noindex, nofollow' },
          { key: 'Referrer-Policy', value: 'no-referrer' },
        ],
      },
    ]
  },
}

module.exports = nextConfig
