# TO-DO-LIST-application
A Simple and functional todo list CRUD application; utilizing the core fundamentals of Javascript.  Built in HTML, CSS, and vanilla JS.
This project provides a lightweight task manager that stores tasks in the browser using `localStorage`, supports adding tasks, marking them complete, editing existing entries, and deleting tasks.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Features](#features)
- [How It Works](#how-it-works)
- [Usage](#usage)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Customization](#customization)
- [Browser Support](#browser-support)
- [Notes](#notes)

---

## Project Overview

This is a small front-end application that demonstrates a functional to-do list with a clean user interface. It is implemented using:

- `index.html` for the page structure
- `style.css` for styling and animations
- `script.js` for the application logic and task persistence

The app is designed to be easy to run locally and customize.

---

## Features

- Add a new task
- Mark tasks complete or incomplete
- Edit existing tasks inline
- Delete tasks
- Persist task list across page refreshes using browser `localStorage`
- Keyboard support for adding tasks via Enter
- Responsive, user-friendly UI with hover and active button states

---

## How It Works

### `index.html`

The HTML file defines a single page with:

- a text input for task entry
- an "Add" button
- an unordered list element to contain task items
- a link to the stylesheet and script file

### `style.css`

The CSS styles the app container, input area, buttons, and task rows. It includes:

- modern card-like task items
- hover and scale animations for buttons
- completed task styling with strikethrough text
- a fade-in animation for newly added tasks

### `script.js`

The JavaScript file handles all dynamic behavior:

- DOM selection for input, button, and task list
- loading saved tasks on `DOMContentLoaded`
- creating task items with complete, edit, and delete buttons
- in-place editing of task text
- saving the task list back to `localStorage`
- restoring completed state on page reload

Functions in `script.js`:

- `createTaskItem(taskText, completed = false)` creates the list item element and configures event handlers
- `addTask()` validates input, adds a new task, and clears the input field
- `saveTasksToLocalStorage()` serializes the current task list and saves it
- `loadTasks()` reads saved tasks and recreates them in the UI

---

## Usage

1. Open `index.html` in a browser.
2. Type a task into the input field.
3. Click the `Add` button or press `Enter`.
4. Use the checkbox button to mark a task complete.
5. Click the pen icon to edit a task, then press `Enter` or click the same button again to save.
6. Click the trash icon to remove a task.

Tasks are automatically saved in the browser and restored when you refresh the page.

---

## Installation

This project does not require any build tools or dependencies.

1. Clone or download the repository.
2. Open the folder in a code editor or file explorer.
3. Open `index.html` with your browser.

Optionally, to serve it from a local development server, use any static file server such as Live Server in VS Code.

---

## Project Structure

```
├── index.html     # Main page structure
├── style.css      # Visual styling and animations
├── script.js      # App behavior and localStorage persistence
└── README.md      # Project documentation
```

---

## Customization

To personalize the app, consider:

- editing `style.css` to change colors, spacing, fonts, and layout
- updating the page title or placeholder text in `index.html`
- extending `script.js` to add task categories, due dates, or filters
- adding support for drag-and-drop ordering of tasks

---

## Browser Support

This app works in modern browsers that support:

- `querySelector`
- `localStorage`
- `classList`
- DOM event listeners

It is optimized for desktop screens but can be improved for mobile responsiveness.

---

## Notes

- Task data is stored locally in the browser only and is not shared or synchronized across devices.
- Clearing browser data or using private/incognito mode may remove saved tasks.

---

Enjoy using your personal to-do list app! 📝
