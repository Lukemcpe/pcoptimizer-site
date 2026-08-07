self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open('meetwix-cache').then((cache) => {
      return cache.addAll([
        '/',
        '/index.html',
        '/videos.html',
        '/icons/icon-192x192.png',
        '/icons/icon-512x512.png'
      ]);
    }).catch((error) => {
      console.error('Ошибка при кэшировании:', error);
    })
  );
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      if (response) {
        return response;
      }

      // Кэширование запросов, если они еще не кэшированы
      return fetch(event.request).then((fetchResponse) => {
        if (!fetchResponse || fetchResponse.status !== 200 || fetchResponse.type !== 'basic') {
          return fetchResponse;
        }

        const clonedResponse = fetchResponse.clone();
        caches.open('meetwix-cache').then((cache) => {
          cache.put(event.request, clonedResponse);
        });

        return fetchResponse;
      });
    }).catch((error) => {
      console.error('Ошибка при обработке запроса:', error);
      return caches.match('/');
    })
  );
});
