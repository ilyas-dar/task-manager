const API_URL = 'http://65.1.1.57:5000/api/tasks';

let currentFilter = 'all';
let tasks = [];

async function loadTasks() {
    const response = await fetch(API_URL);
    tasks = await response.json();
    renderTasks();
}

async function addTask() {
    const input = document.getElementById('taskInput');
    const title = input.value.trim();
    
    if (!title) return;
    
    const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title })
    });
    
    const newTask = await response.json();
    tasks.push(newTask);
    input.value = '';
    renderTasks();
}

async function toggleTask(id, completed) {
    await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed })
    });
    await loadTasks();
}

async function deleteTask(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    await loadTasks();
}

function renderTasks() {
    const taskList = document.getElementById('taskList');
    
    let filteredTasks = tasks;
    if (currentFilter === 'active') {
        filteredTasks = tasks.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filteredTasks = tasks.filter(t => t.completed);
    }
    
    taskList.innerHTML = filteredTasks.map(task => `
        <li class="task-item ${task.completed ? 'completed' : ''}">
            <input 
                type="checkbox" 
                class="task-checkbox" 
                ${task.completed ? 'checked' : ''}
                onchange="toggleTask(${task.id}, this.checked)"
            >
            <span class="task-text">${escapeHtml(task.title)}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        </li>
    `).join('');
    
    // Update active filter button styling
    document.querySelectorAll('.filters button').forEach(btn => {
        btn.classList.remove('active');
        if (btn.textContent.toLowerCase() === currentFilter) {
            btn.classList.add('active');
        }
    });
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event listeners
document.getElementById('addBtn').addEventListener('click', addTask);
document.getElementById('taskInput').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTask();
});
document.getElementById('filterAll').addEventListener('click', () => {
    currentFilter = 'all';
    renderTasks();
});
document.getElementById('filterActive').addEventListener('click', () => {
    currentFilter = 'active';
    renderTasks();
});
document.getElementById('filterCompleted').addEventListener('click', () => {
    currentFilter = 'completed';
    renderTasks();
});

// Load tasks on startup
loadTasks();
