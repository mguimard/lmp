const KEY = "taskflow.tasks";

export function loadTasks() {
  try {
    const tasks = JSON.parse(localStorage.getItem(KEY));
    return Array.isArray(tasks) ? tasks : [];
  } catch (err) {
    console.warn("Error while reading from local storage", err);
    return [];
  }
}

export function saveTasks(tasks) {
  localStorage.setItem(KEY, JSON.stringify(tasks));
}
