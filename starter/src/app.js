import { loadTasks } from './storage.js';
import { countRemaining, filterTasks } from './tasks.js';

const state = { tasks: loadTasks(), filter: 'all' };
const form = document.querySelector('#task-form');
const input = document.querySelector('#task-title');
const list = document.querySelector('#task-list');
const filter = document.querySelector('#filter');
const count = document.querySelector('#task-count');
const status = document.querySelector('#status');
const sync = document.querySelector('#sync');

function render() {

  // Mettre à jour le compteur et prévoir un état vide.
  const visibleTasks = filterTasks(state.tasks, state.filter);
  count.textContent = String(countRemaining(state.tasks));
  list.replaceChildren();

  if (!visibleTasks.length) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'Aucune tâche pour le moment.';
    list.append(empty);
    return;
  }

  // TP 2 - DOM : afficher les tâches filtrées sans utiliser innerHTML.

}

form.addEventListener('submit', event => {
  event.preventDefault();
});

filter.addEventListener('change', event => {
});

sync.addEventListener('click', async () => {

});


list.addEventListener('click', event => {
  event.preventDefault();

  // TP 2 - toggle task

  // TP 5 - sauvegarder après chaque modification.

});


// TP 5 : enregistrer le Service Worker après avoir créé sw.js.

render();


// TP1 tests
/*
console.log(normalizeTitle('   Do     this   '))
console.log(normalizeTitle(null))

try {
  addTask([], '')
} catch (err) {
  console.error(err)
}

let tasks = addTask([], '  Do   this ')

tasks = addTask(tasks, '  Do   that ')
console.log(tasks)

console.log(countRemaining(tasks))
*/