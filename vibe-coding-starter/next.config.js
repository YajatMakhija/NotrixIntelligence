const withBundleAnalyzer = require('@next/bundle-analyzer')({
  enabled: process.env.ANALYZE === 'true',
});

// Keep in sync with data/notrix/landing.ts.
const appUrl = (
  process.env.NEXT_PUBLIC_NOTRIX_APP_URL ||
  'https://app.notrix.si'
).replace(/\/+$/, '');

// You might need to insert additional domains in script-src if you are using external services
const ContentSecurityPolicy = `
  default-src 'self';
  script-src 'self' 'unsafe-eval' 'unsafe-inline' *.vercel-analytics.com *.vercel-scripts.com *.cloudflareinsights.com;
  style-src 'self' 'unsafe-inline';
  img-src *.supabase.co * blob: data:;
  media-src 'self' *.s3.amazonaws.com *.shipixen.com;
  connect-src *;
  font-src 'self';
`;

const securityHeaders = [
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP
  {
    key: 'Content-Security-Policy',
    value: ContentSecurityPolicy.replace(/\n/g, ''),
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Referrer-Policy
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Frame-Options
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-Content-Type-Options
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/X-DNS-Prefetch-Control
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Strict-Transport-Security
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=31536000; includeSubDomains',
  },
  // https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Feature-Policy
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=()',
  },
];

/**
 * @type {import('next/dist/next-server/server/config').NextConfig}
 **/
module.exports = () => {
  const plugins = [withBundleAnalyzer];
  return plugins.reduce((acc, next) => next(acc), {
    reactStrictMode: true,
    devIndicators: false,
    pageExtensions: ['ts', 'tsx', 'js', 'jsx', 'md', 'mdx'],
    eslint: {
      dirs: ['app', 'components', 'layouts', 'scripts'],
    },
    images: {
      remotePatterns: [
        {
          protocol: 'https',
          hostname: 'picsum.photos',
          port: '',
          pathname: '**/*',
        },
        {
          protocol: 'https',
          hostname: 'images.unsplash.com',
          port: '',
          pathname: '**/*',
        },
        {
          protocol: 'https',
          hostname: 'shipixen.com',
          port: '',
          pathname: '**/*',
        },
      ],
    },
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: securityHeaders,
        },
      ];
    },
    // Short URLs on the marketing site; the real auth pages live on the app.
    // 307 (not permanent) until the final app domain is in place. Query strings pass through.
    async redirects() {
      const authPages = ['login', 'signup'].map((page) => ({
        source: `/${page}`,
        destination: `${appUrl}/${page}`,
        permanent: false,
      }));
      // Old template pages and the duplicate home page: one permanent address each, so crawlers stop
      // seeing two copies of the landing page or dead pages.
      const retired = ['notrix', 'features', 'press', 'careers', 'help', 'status'].map((page) => ({
        source: `/${page}`,
        destination: '/',
        permanent: true,
      }));
      return [
        ...authPages,
        ...retired,
        { source: '/faq', destination: 'https://docs.notrix.si/faq', permanent: true },
      ];
    },
    // docs.notrix.si/<slug>.md: the docs page as Markdown for AI assistants.
    async rewrites() {
      return [{ source: '/:slug.md', destination: '/docs-md/:slug' }];
    },
    webpack: (config, options) => {
      config.module.rules.push({
        test: /\.svg$/,
        use: ['@svgr/webpack'],
      });

      return config;
    },
  });
};
