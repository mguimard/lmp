# Solution TP 2 · Construire l'interface DOM

La correction se fait dans `starter/src/app.js`. Les fonctions métier sont importées depuis `tasks.js`; l'interface ne réimplémente donc pas les règles de tâche.

## 1. Implémenter les opérations métier

Dans `starter/src/tasks.js` :

```js
export function toggleTask(tasks, id) {
  return tasks.map(task => task.id === id
    ? { ...task, done: !task.done }
    : task
  );
}

export function removeTask(tasks, id) {
  return tasks.filter(task => task.id !== id);
}

export function filterTasks(tasks, filter) {
  if (filter === 'active') return tasks.filter(task => !task.done);
  if (filter === 'done') return tasks.filter(task => task.done);
  return tasks;
}
```

Les trois fonctions retournent un nouvel état et ne modifient pas le tableau reçu. Une valeur de filtre inconnue se comporte comme `all`.


## 2. Implémenter `render()`

```js
function render() {
  const visibleTasks = filterTasks(state.tasks, state.filter);
  count.textContent = String(countRemaining(state.tasks));
  list.replaceChildren();

  if (!visibleTasks.length) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = state.tasks.length
      ? 'Aucune tâche dans ce filtre.'
      : 'Aucune tâche pour le moment.';
    list.append(empty);
    return;
  }

  for (const task of visibleTasks) {
    const item = document.createElement('li');
    item.className = task.done ? 'done' : '';
    item.dataset.id = task.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = task.done;
    checkbox.dataset.action = 'toggle';
    checkbox.setAttribute('aria-label', `Terminer ${task.title}`);

    const title = document.createElement('span');
    title.className = 'title';
    title.textContent = task.title;

    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'delete';
    remove.dataset.action = 'remove';
    remove.textContent = 'Supprimer';

    item.append(checkbox, title, remove);
    list.append(item);
  }
}
```

Points importants :

- `replaceChildren()` retire les anciennes lignes ;
- `textContent` empêche un titre utilisateur d'être interprété comme HTML ;
- `dataset.id` permet de retrouver la tâche concernée ;
- le compteur utilise toutes les tâches, même avec un filtre actif.

## 3. Ajouter une tâche avec le formulaire

```js
form.addEventListener('submit', event => {
  event.preventDefault();

  try {
    state.tasks = addTask(state.tasks, input.value);
    saveTasks(state.tasks);
    input.value = '';
    status.textContent = 'Tâche ajoutée.';
    render();
    input.focus();
  } catch (error) {
    status.textContent = error.message;
  }
});
```

Si le titre est invalide, l'exception est affichée et la saisie est conservée.

## 4. Gérer le filtre

```js
filter.addEventListener('change', event => {
  state.filter = event.target.value;
  render();
});
```

Le filtre change uniquement ce qui est affiché. Il ne supprime aucune tâche de `state.tasks`.

## 5. Utiliser la délégation d'événements

```js
list.addEventListener('click', event => {
  const item = event.target.closest('li[data-id]');
  const action = event.target.dataset.action;

  if (!item || !action) return;

  if (action === 'toggle') {
    state.tasks = toggleTask(state.tasks, item.dataset.id);
    status.textContent = 'Tâche mise à jour.';
  }

  if (action === 'remove') {
    state.tasks = removeTask(state.tasks, item.dataset.id);
    status.textContent = 'Tâche supprimée.';
  }

  saveTasks(state.tasks);
  render();
});
```

Un seul listener sur `#task-list` fonctionne aussi pour les lignes créées après le chargement initial.

## 6. Initialiser et vérifier

```js
render();
```

Tester l'ajout, le filtrage, la coche, la suppression, un titre contenant des balises HTML et le parcours au clavier.
