const headers = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'" },
];

/** @type {import('next').NextConfig} */
export default {
  poweredByHeader: false,
  compress: true,
  experimental: { serverActions: { bodySizeLimit: '32kb' } },
  images: { formats: ['image/avif','image/webp'] },
  async headers() {
    return [
      { source: '/:path*', headers },
      ...['/owner/:path*','/dashboard/:path*','/api/:path*'].map(source => ({
        source, headers: [{key:'X-Robots-Tag',value:'noindex, nofollow'}, {key:'Referrer-Policy',value:'no-referrer'}],
      })),
    ];
  },
};
