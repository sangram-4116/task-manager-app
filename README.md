# Simple Task Management Application

A responsive single-page Task Management Application built with semantic HTML5, modern CSS3, and vanilla JavaScript featuring full CRUD functionality, inline editing, status filtering, and `LocalStorage` persistence.

## Features
* **Create Tasks:** Add new tasks with priority levels (`High`, `Medium`, `Low`) and optional due dates.
* **Complete & Filter:** Toggle completion status with instant visual strike-through styling and filter between `All`, `Pending`, and `Completed` tasks.
* **Inline Editing:** Click **Edit** on any task to modify its title inline and save immediately.
* **Delete Tasks:** Remove completed or unwanted tasks with one click.
* **LocalStorage Persistence:** Automatically syncs all task changes to browser `LocalStorage` so tasks remain saved across page reloads.

## Project Structure
```text
task-manager-app/
├── assets/
│   └── screenshots/
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── index.html
└── README.md
