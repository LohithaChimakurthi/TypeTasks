/** Adds a task immutably, using the next available numeric ID. */
export function addTask(tasks, title) {
    const nextId = tasks.reduce((largestId, task) => Math.max(largestId, task.id), 0) + 1;
    return [...tasks, { id: nextId, title, status: "todo" }];
}
/** Advances todo -> in-progress -> done without mutating the input. */
export function advanceTask(tasks, id) {
    return tasks.map((task) => {
        if (task.id !== id)
            return task;
        const nextStatus = task.status === "todo" ? "in-progress" :
            task.status === "in-progress" ? "done" : "done";
        return { ...task, status: nextStatus };
    });
}
/** Marks the matching task done immediately without mutating the input. */
export function completeTask(tasks, id) {
    return tasks.map((task) => task.id === id ? { ...task, status: "done" } : task);
}
/** Returns a new array containing only tasks with the requested status. */
export function filterByStatus(tasks, status) {
    return tasks.filter((task) => task.status === status);
}
/** Removes a task by ID without mutating the input. */
export function deleteTask(tasks, id) {
    return tasks.filter((task) => task.id !== id);
}
