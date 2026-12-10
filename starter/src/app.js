import "../styles.css";

import { fetchTasks } from "./api.js";
import { formatDate } from "./format.js";
import { loadTasks, saveTasks } from "./storage.js";
import { addTask, countRemaining, filterTasks, removeTask, toggleTask } from "./tasks.js";
import { add } from "./utils.ts";

console.log(add(1,2));

const state = { tasks: loadTasks(), filter: "all" };
const form = document.querySelector("#task-form");
const input = document.querySelector("#task-title");
const list = document.querySelector("#task-list");
const filter = document.querySelector("#filter");
const count = document.querySelector("#task-count");
const status = document.querySelector("#status");
const sync = document.querySelector("#sync");

const ACTIONS = {
  TOGGLE: "toggle",
  DELETE: "delete"
};

export function render(ul = list) {

  // Mettre à jour le compteur et prévoir un état vide.
  const visibleTasks = filterTasks(state.tasks, state.filter);
  count.textContent = String(countRemaining(state.tasks));
  ul.replaceChildren();

  if (!visibleTasks.length) {
    const empty = document.createElement("li");
    empty.className = "empty";
    empty.textContent = "Aucune tâche pour le moment.";
    ul.append(empty);
    return;
  }

  for (const task of visibleTasks) {
    const li = document.createElement("li");
    li.dataset.id = task.id;
    li.className = task.done ? "done" : "";

    const chk = document.createElement("input");
    chk.type = "checkbox";
    chk.checked = task.done;
    chk.dataset.action = ACTIONS.TOGGLE;
    chk.setAttribute("aria-label", `Terminer la tâche ${task.title}`);

    const span = document.createElement("span");
    span.className = "title";
    span.textContent = task.title + " - " + (task.createdAt ? formatDate(task.createdAt) : "?");

    const deleteButton = document.createElement("button");
    deleteButton.className = "delete";
    deleteButton.dataset.action = ACTIONS.DELETE;
    deleteButton.textContent = "Supprimer";
    deleteButton.setAttribute("aria-label", `Supprimer la tâche ${task.title}`);

    li.append(chk, span, deleteButton);
    ul.append(li);
  }
}

form.addEventListener("submit", event => {
  event.preventDefault();
  try {
    state.tasks = addTask(state.tasks, input.value);
    saveTasks(state.tasks);
    input.value = "";
    status.textContent = "Tâche ajoutée";
    input.focus();
    render();
  } catch (err) {
    status.textContent = err.message;
  }

});

filter.addEventListener("change", () => {
  state.filter = filter.value;
  render();
});

sync.addEventListener("click", async () => {

  sync.disabled = true;

  try {
    state.tasks = await fetchTasks(`${APP_BACKEND_URL}/tasks`);
    render();
  } catch (err) {
    status.textContent = err.message;
  } finally {
    sync.disabled = false;
  }

});

list.addEventListener("click", event => {
  event.preventDefault();

  const item = event.target.closest("li[data-id]");
  const action = event.target.dataset.action;

  console.log(item, action);

  if (item && action) {
    switch (action) {
      case ACTIONS.TOGGLE:
        state.tasks = toggleTask(state.tasks, item.dataset.id);
        saveTasks(state.tasks);
        status.textContent = "Tâche mise à jour";
        render();
        break;
      case ACTIONS.DELETE:
        state.tasks = removeTask(state.tasks, item.dataset.id);
        saveTasks(state.tasks);
        status.textContent = "Tâche supprimée";
        render();
        break;
    }
  }

  // TP 5 - sauvegarder après chaque modification.
});



// TP 5 : enregistrer le Service Worker après avoir créé sw.js.

render();

console.log("Production build", APP_PRODUCTION);

// SSE 
const sse = new EventSource(`${APP_BACKEND_URL}/events`);

sse.addEventListener("task-updated", (event) => {
  const data = JSON.parse(event.data);
  state.tasks = [...state.tasks, data.task];
  saveTasks(state.tasks);
  render();
});

// Service worker
if ("serviceWorker" in navigator && APP_PRODUCTION)
  navigator.serviceWorker.register("./sw.js").catch(() => {
    status.textContent = "Mode hors ligne indisponible.";
  });