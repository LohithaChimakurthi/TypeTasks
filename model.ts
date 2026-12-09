export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

/**
 * Adds a task without mutating the original array.
 * The new ID is one greater than the largest existing ID (or 1 for an empty list).
 */
export function addTask(tasks: Task[], title: string): Task[] {
  const nextId = tasks.reduce((largestId, task) => Math.max(largestId, task.id), 0) + 1;
  const newTask: Task = {
    id: nextId,
    title,
    status: "todo",
  };

  return [...tasks, newTask];
}

/**
 * Returns a new array with the matching task marked as done.
 * If the ID is not found, the returned array contains the original tasks.
 */
export function completeTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) =>
    task.id === id ? { ...task, status: "done" } : task
  );
}

/** Returns a new array containing only tasks with the requested status. */
export function filterByStatus(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

/** Extra operation: removes the task with the given ID without mutating the input. */
export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter((task) => task.id !== id);
}
