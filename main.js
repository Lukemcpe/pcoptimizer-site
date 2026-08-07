if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((registration) => {
        console.log('Service Worker зарегистрирован:', registration);
      })
      .catch((error) => {
        console.error('Ошибка при регистрации Service Worker:', error);
      });
  });
} else {
  console.warn('Service Worker не поддерживается этим браузером.');
}
