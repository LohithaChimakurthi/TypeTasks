# TypeTasks — Part 1: Typed Model

A TypeScript-only task model for the TypeTasks assignment. This repository contains the data types and immutable task operations; it intentionally has no UI.

## Setup and type-check

```bash
npm install
npm run typecheck
```

The project uses TypeScript with `strict: true` and `noEmit: true`. A successful type-check reports no type errors.

## Type-safety checks

The following examples are intentionally invalid. Uncomment each one in a temporary test file to confirm TypeScript rejects it, then keep it commented out of submitted source:

```ts
// import { filterByStatus, Task } from "./model";
// const missingStatus: Task = { id: 1, title: "Review notes" };
// const stringId: Task = { id: "3", title: "Fix layout", status: "todo" };
// filterByStatus([], "finished");
```

## Operations

- `addTask` adds a new `todo` task with an ID greater than the existing IDs.
- `completeTask` marks the matching task as `done`.
- `filterByStatus` returns tasks matching a valid `TaskStatus`.
- `deleteTask` is the additional typed operation; it removes the task with the given ID.
