# Solution TP 5 · Stockage et PWA

```js
const KEY = 'taskflow.tasks';

export function loadTasks() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}
```

Enregistrer le Service Worker :

```js
if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js');
}
```

Service Worker minimal :

```js
const CACHE = 'taskflow-v1';
const ASSETS = ['./', './index.html', './styles.css', './dist/app.js'];

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', event => {
  event.respondWith(caches.match(event.request).then(
    cached => cached || fetch(event.request)
  ));
});
```
