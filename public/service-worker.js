const CACHE_NAME = 'thierno-portfolio-v1'
const PRECACHE_URLS = [
  '/manifest.webmanifest',
  '/icons/portfolio-192.png',
  '/icons/portfolio-512.png',
  '/portfolio-qr.png',
  '/CV-Thierno-Amadou-BA.pdf'
]

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME)
    const response = await fetch('/')
    if (!response.ok) {
      throw new Error(`Impossible de précharger la page d’accueil (${response.status}).`)
    }

    const html = await response.clone().text()
    await cache.put('/', response)

    const assets = [...html.matchAll(/(?:src|href)="([^"]+\.(?:js|css))"/g)]
      .map(([, asset]) => new URL(asset, self.location.origin))
      .filter((asset) => asset.origin === self.location.origin && asset.pathname.startsWith('/assets/'))
      .map((asset) => asset.pathname)

    await cache.addAll([...PRECACHE_URLS, ...assets])
  })())
  self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const cacheNames = await caches.keys()
    await Promise.all(
      cacheNames
        .filter((cacheName) => cacheName.startsWith('thierno-portfolio-') && cacheName !== CACHE_NAME)
        .map((cacheName) => caches.delete(cacheName))
    )
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', (event) => {
  const request = event.request
  const requestUrl = new URL(request.url)

  if (request.method !== 'GET' || requestUrl.origin !== self.location.origin) {
    return
  }

  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request)
        const cache = await caches.open(CACHE_NAME)
        await cache.put('/', response.clone())
        return response
      } catch {
        return (await caches.match('/')) || Response.error()
      }
    })())
    return
  }

  if (requestUrl.pathname.startsWith('/assets/') || PRECACHE_URLS.includes(requestUrl.pathname)) {
    event.respondWith((async () => {
      const cachedResponse = await caches.match(request)
      if (cachedResponse) {
        return cachedResponse
      }

      const response = await fetch(request)
      if (response.ok) {
        const cache = await caches.open(CACHE_NAME)
        await cache.put(request, response.clone())
      }
      return response
    })())
  }
})
