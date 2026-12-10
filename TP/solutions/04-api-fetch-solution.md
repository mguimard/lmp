# Solution TP 4 · API et asynchronisme

```js
export async function fetchTasks(url, signal) {
  const response = await fetch(url, { signal });
  if (!response || !response.ok) {
    throw new Error(`La synchronisation a échoué (${response?.status}).`);
  }
  const data = await response.json();
  if (!Array.isArray(data)) throw new Error('Réponse API invalide.');
  return data;
}
```
ou 

```js
export async function fetchTasks(url, signal) {
    const data = await fetch(url, { signal })
        .then(response => { if (!response.ok) throw new Error(`La synchronisation a échoué (${response.status}).`);
                            return response.json(); })    
        .catch((error) => { throw new Error(`La synchronisation a échoué (${error}).`);
        });
    if (!Array.isArray(data)) throw new Error('Réponse API invalide.');
    return data;   
}
```


Dans l'application :

```js
sync.addEventListener('click', async () => {
  sync.disabled = true;
  status.textContent = 'Synchronisation en cours...';
  try {
    state.tasks = await fetchTasks('http://127.0.0.1:8000/api/tasks');
    saveTasks(state.tasks);
    status.textContent = 'Tâches synchronisées.';
    render();
  } catch (error) {
    status.textContent = error.message;
  } finally {
    sync.disabled = false;
  }
});
```

Voir aussi `backend/server.py` pour les routes Python.

Pour le sse, mettre ds `app.js` :
```js
const events = new EventSource("http://127.0.0.1:8000/api/events");


events.addEventListener("task-updated", function (event) {
    const message = JSON.parse(event.data);

    console.log("Nouvelle tâche reçue :", message.task);

    state.tasks = addTask(state.tasks, message.task.title);

    saveTasks(state.tasks); 
    status.textContent = 'Nouvelle tâche reçue via SSE.';
    
    render();
});

events.onerror = function (error) {
    console.error("Connexion SSE :", error);
};
```

