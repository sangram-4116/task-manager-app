// State & LocalStorage Key
const STORAGE_KEY = 'task_manager_items_v1';
let tasks = [];
let currentFilter = 'all';

// DOM Elements
const taskForm = document.getElementById('taskForm');
const taskTitleInput = document.getElementById('taskTitle');
const taskPrioritySelect = document.getElementById('taskPriority');
const taskDueDateInput = document.getElementById('taskDueDate');
const taskList = document.getElementById('taskList');
const taskCounter = document.getElementById('taskCounter');
const filterButtons = document.querySelectorAll('.filter-btn');

// Load tasks from LocalStorage on startup
function loadTasksFromStorage() {
    const saved = localStorage.getItem(STORAGE_KEY);
    tasks = saved ? JSON.parse(saved) : [];
}

// Save tasks array to LocalStorage
function saveTasksToStorage() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Add a new task
function addTask(title, priority, dueDate) {
    const newTask = {
        id: Date.now(),
        title: title.trim(),
        priority,
        dueDate: dueDate || 'No due date',
        completed: false,
        isEditing: false
    };

    tasks.unshift(newTask);
    saveTasksToStorage();
    renderTasks();
}

// Toggle completed state
function toggleTaskComplete(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, completed: !task.completed } : task
    );
    saveTasksToStorage();
    renderTasks();
}

// Enable inline edit mode
function startEditingTask(id) {
    tasks = tasks.map(task =>
        task.id === id ? { ...task, isEditing: true } : { ...task, isEditing: false }
    );
    renderTasks();
}

// Save inline edited title
function saveEditedTask(id, updatedTitle) {
    const trimmed = updatedTitle.trim();
    if (!trimmed) return;

    tasks = tasks.map(task =>
        task.id === id ? { ...task, title: trimmed, isEditing: false } : task
    );
    saveTasksToStorage();
    renderTasks();
}

// Delete a task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasksToStorage();
    renderTasks();
}

// Render filtered tasks to the DOM
function renderTasks() {
    taskList.innerHTML = '';

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === 'pending') return !task.completed;
        if (currentFilter === 'completed') return task.completed;
        return true;
    });

    // Update pending counter
    const pendingCount = tasks.filter(t => !t.completed).length;
    taskCounter.textContent = `${pendingCount} ${pendingCount === 1 ? 'task' : 'tasks'} remaining`;

    if (filteredTasks.length === 0) {
        taskList.innerHTML = `<li class="empty-state">No tasks to display in this view.</li>`;
        return;
    }

    filteredTasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `task-item ${task.completed ? 'completed' : ''}`;

        // Left section (Checkbox + Title/Edit Input + Meta)
        const leftDiv = document.createElement('div');
        leftDiv.className = 'task-left';

        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.className = 'task-checkbox';
        checkbox.checked = task.completed;
        checkbox.addEventListener('change', () => toggleTaskComplete(task.id));

        const detailsDiv = document.createElement('div');
        detailsDiv.className = 'task-details';

        if (task.isEditing) {
            const editInput = document.createElement('input');
            editInput.type = 'text';
            editInput.className = 'edit-input';
            editInput.value = task.title;
            editInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') saveEditedTask(task.id, editInput.value);
            });
            detailsDiv.appendChild(editInput);
        } else {
            const titleSpan = document.createElement('span');
            titleSpan.className = 'task-title';
            titleSpan.textContent = task.title;
            detailsDiv.appendChild(titleSpan);
        }

        const metaDiv = document.createElement('div');
        metaDiv.className = 'task-meta';
        metaDiv.innerHTML = `
            <span class="badge badge-${task.priority}">${task.priority}</span>
            <span>Due: ${task.dueDate}</span>
        `;
        detailsDiv.appendChild(metaDiv);

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(detailsDiv);

        // Right section (Edit/Save + Delete buttons)
        const actionsDiv = document.createElement('div');
        actionsDiv.className = 'task-actions';

        if (task.isEditing) {
            const saveBtn = document.createElement('button');
            saveBtn.type = 'button';
            saveBtn.className = 'btn-save';
            saveBtn.textContent = 'Save';
            saveBtn.addEventListener('click', () => {
                const inputField = detailsDiv.querySelector('.edit-input');
                saveEditedTask(task.id, inputField.value);
            });
            actionsDiv.appendChild(saveBtn);
        } else {
            const editBtn = document.createElement('button');
            editBtn.type = 'button';
            editBtn.className = 'btn-edit';
            editBtn.textContent = 'Edit';
            editBtn.addEventListener('click', () => startEditingTask(task.id));
            actionsDiv.appendChild(editBtn);
        }

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'btn-delete';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTask(task.id));
        actionsDiv.appendChild(deleteBtn);

        li.appendChild(leftDiv);
        li.appendChild(actionsDiv);
        taskList.appendChild(li);
    });
}

// Form Submit Event Listener
taskForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = taskTitleInput.value;
    if (!title.trim()) return;

    addTask(title, taskPrioritySelect.value, taskDueDateInput.value);
    taskForm.reset();
});

// Filter Button Event Listeners
filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        renderTasks();
    });
});

// Initialize Application on DOMContentLoaded
document.addEventListener('DOMContentLoaded', () => {
    loadTasksFromStorage();
    renderTasks();
});
