# Solution TP 1 · Fondamentaux

Dans `starter/src/tasks.js` :

```js
export function normalizeTitle(title) {
  return String(title ?? '').trim().replace(/\s+/g, ' ');
}

export function addTask(tasks, title, now = new Date()) {
  const cleanTitle = normalizeTitle(title);
  if (!cleanTitle) throw new Error('Le titre est obligatoire.');
  return [...tasks, {
    id: crypto.randomUUID(),
    title: cleanTitle,
    done: false,
    createdAt: now.toISOString()
  }];
}

export function countRemaining(tasks) {
  return tasks.filter(task => !task.done).length;
}
```

Les fonctions retournent de nouveaux tableaux : elles ne modifient pas l'état reçu.


