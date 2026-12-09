import { addTask, advanceTask, filterByStatus, } from "./model.js";
let tasks = [
    { id: 1, title: "Sketch the plan for the week", status: "todo" },
    { id: 2, title: "Make a start on the first important task", status: "in-progress" },
    { id: 3, title: "Take a proper lunch break", status: "done" },
];
let activeFilter = "all";
const addForm = document.getElementById("add-form");
const titleInput = document.getElementById("task-title");
const taskList = document.getElementById("task-list");
const filterButtons = document.querySelectorAll("[data-filter]");
function isTaskFilter(value) {
    return value === "all" || value === "todo" || value === "in-progress" || value === "done";
}
function renderTasks() {
    const visibleTasks = activeFilter === "all" ? tasks : filterByStatus(tasks, activeFilter);
    taskList.replaceChildren();
    if (visibleTasks.length === 0) {
        const emptyItem = document.createElement("li");
        emptyItem.className = "empty-state";
        emptyItem.textContent =
            activeFilter === "all"
                ? "Nothing here yet. Add a task above to get started."
                : "No tasks in this filter. Try another one.";
        taskList.append(emptyItem);
    }
    visibleTasks.forEach((task) => {
        const item = document.createElement("li");
        item.className = "task-card";
        const main = document.createElement("div");
        main.className = "task-main";
        const title = document.createElement("p");
        title.className = "task-title";
        title.textContent = task.title;
        const meta = document.createElement("div");
        meta.className = "task-meta";
        const badge = document.createElement("span");
        badge.className = `status-badge status-${task.status}`;
        badge.textContent =
            task.status === "in-progress"
                ? "In progress"
                : task.status === "todo"
                    ? "To do"
                    : "Done";
        const idLabel = document.createElement("span");
        idLabel.className = "task-id";
        idLabel.textContent = `TASK #${task.id}`;
        meta.append(badge, idLabel);
        main.append(title, meta);
        const advanceButton = document.createElement("button");
        advanceButton.type = "button";
        advanceButton.className = "advance-button";
        advanceButton.textContent =
            task.status === "todo"
                ? "Start →"
                : task.status === "in-progress"
                    ? "Complete ✓"
                    : "Completed";
        advanceButton.disabled = task.status === "done";
        advanceButton.setAttribute("aria-label", `Advance ${task.title}`);
        advanceButton.addEventListener("click", () => {
            tasks = advanceTask(tasks, task.id);
            renderTasks();
        });
        item.append(main, advanceButton);
        taskList.append(item);
    });
    filterButtons.forEach((button) => {
        const selected = button.dataset.filter === activeFilter;
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
    });
}
addForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = titleInput.value.trim();
    if (title.length === 0) {
        titleInput.focus();
        return;
    }
    tasks = addTask(tasks, title);
    titleInput.value = "";
    activeFilter = "all";
    renderTasks();
    titleInput.focus();
});
filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const selectedFilter = button.dataset.filter;
        if (isTaskFilter(selectedFilter)) {
            activeFilter = selectedFilter;
            renderTasks();
        }
    });
});
renderTasks();
