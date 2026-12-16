import type { NextConfig } from 'next';

// Only the dedicated, configured public media domain may be optimized.
const remotePatterns: NonNullable<NonNullable<NextConfig['images']>['remotePatterns']> = [];
try {
 const u=new URL(process.env.R2_PUBLIC_BASE_URL??'');
 if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&u.pathname==='/'&&!u.search&&!u.hash) remotePatterns.push({protocol:'https',hostname:u.hostname,pathname:'/products/**',search:''});
}catch{}
const config: NextConfig = {
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  images: { remotePatterns },
  async headers() {
    return [{
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
        { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'" },
      ],
    }];
  },
};

export default config;
