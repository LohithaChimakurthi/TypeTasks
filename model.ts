export type TaskStatus = "todo" | "in-progress" | "done";

export interface Task {
  id: number;
  title: string;
  status: TaskStatus;
}

/** Adds a task immutably, using the next available numeric ID. */
export function addTask(tasks: Task[], title: string): Task[] {
  const nextId = tasks.reduce((largestId, task) => Math.max(largestId, task.id), 0) + 1;
  return [...tasks, { id: nextId, title, status: "todo" }];
}

/** Advances todo -> in-progress -> done without mutating the input. */
export function advanceTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) => {
    if (task.id !== id) return task;
    const nextStatus: TaskStatus =
      task.status === "todo" ? "in-progress" :
      task.status === "in-progress" ? "done" : "done";
    return { ...task, status: nextStatus };
  });
}

/** Marks the matching task done immediately without mutating the input. */
export function completeTask(tasks: Task[], id: number): Task[] {
  return tasks.map((task) => task.id === id ? { ...task, status: "done" } : task);
}

/** Returns a new array containing only tasks with the requested status. */
export function filterByStatus(tasks: Task[], status: TaskStatus): Task[] {
  return tasks.filter((task) => task.status === status);
}

/** Removes a task by ID without mutating the input. */
export function deleteTask(tasks: Task[], id: number): Task[] {
  return tasks.filter((task) => task.id !== id);
}
