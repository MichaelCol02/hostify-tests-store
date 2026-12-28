/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost', 'vercel.app'],
  },
  // Antes las ponía netlify.toml; aquí valen en cualquier hosting.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        ],
      },
      // Que ningún CDN guarde respuestas de la tienda (créditos, pagos, canjes).
      { source: '/api/:path*', headers: [{ key: 'Cache-Control', value: 'private, no-store' }] },
    ]
  },
  webpack(config) {
    // Los tests que viven dentro de la tienda (tests-internos/*.html) se
    // empaquetan como texto en el servidor; así nunca quedan en una carpeta
    // pública y solo salen por /t/<intento>, después de pagar.
    config.module.rules.push({ test: /\.html$/, type: 'asset/source' })
    return config
  },
}

module.exports = nextConfig
