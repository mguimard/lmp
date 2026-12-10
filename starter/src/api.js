import { isTask } from "./tasks.ts";

export async function fetchTasks(url, signal) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Echec de synchronisation: ${response.status}`);
  const tasks = await response.json();
  if (!Array.isArray(tasks)) throw new Error("Réponse API non valide");
  
  for(const value of tasks){
    if(!isTask(value)){
      throw new Error("Réponse API non valide");
    }
  }

  return tasks;
}
