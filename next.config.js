/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Solo imágenes propias: el optimizador no descarga nada de otros sitios ni acepta SVG.
  images: { remotePatterns: [], dangerouslyAllowSVG: false },
  // Antes las ponía netlify.toml; aquí valen en cualquier hosting.
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
          { key: 'Permissions-Policy', value: 'geolocation=(), camera=(self), microphone=(self), payment=(self)' },
          // Nadie puede incrustar la tienda en otra página ni cargarle complementos o cambiarle la base.
          { key: 'Content-Security-Policy', value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'" },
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
