import type { Task, FilterOptions } from "../types";

export function filterTasks(tasks: Task[], filters: FilterOptions): Task[] {
  return tasks.filter((task) => {
  
    if (filters.status && task.status !== filters.status) {
      return false;
    }

    if (filters.intensity && task.intensity !== filters.intensity) {
      return false;
    }

    if (filters.search) {
      const searchLower = filters.search.toLowerCase();
      const titleLower = task.title.toLowerCase();

      if (!titleLower.includes(searchLower)) {
        return false;
      }
    }

    return true;
  });
}
