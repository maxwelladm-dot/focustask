const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const categorySelect = document.getElementById('category-select');
const todoList = document.getElementById('todo-list');
const progressFill = document.getElementById('progress-fill');
const progressPercentage = document.getElementById('progress-percentage');
const statsText = document.getElementById('stats-text');
const themeToggle = document.getElementById('theme-toggle');
const filterBtns = document.querySelectorAll('.filter-btn');
const clearCompletedBtn = document.getElementById('clear-completed');

let tasks = JSON.parse(localStorage.getItem('focusTasks')) || [];
let currentFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
    render();
    if (localStorage.getItem('darkTheme') === 'active') {
        document.body.classList.add('dark-theme');
        themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
    }
});

todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    tasks.push({
        id: Date.now(),
        text: todoInput.value,
        category: categorySelect.value,
        completed: false
    });
    todoInput.value = '';
    saveAndRender();
});

themeToggle.onclick = () => {
    document.body.classList.toggle('dark-theme');
    const isDark = document.body.classList.contains('dark-theme');
    themeToggle.innerHTML = isDark ? '<i class="fas fa-sun"></i>' : '<i class="fas fa-moon"></i>';
    localStorage.setItem('darkTheme', isDark ? 'active' : 'inactive');
};

function render() {
    todoList.innerHTML = '';
    const filtered = tasks.filter(t => {
        if (currentFilter === 'pending') return !t.completed;
        if (currentFilter === 'completed') return t.completed;
        return true;
    });

    filtered.forEach(t => {
        const li = document.createElement('li');
        li.className = `task-item ${t.completed ? 'completed' : ''}`;
        li.innerHTML = `
            <input type="checkbox" ${t.completed ? 'checked' : ''} onclick="toggle(${t.id})">
            <span class="cat-tag tag-${t.category}">${t.category}</span>
            <span class="task-text">${t.text}</span>
            <button class="delete-btn" onclick="remove(${t.id})"><i class="fas fa-trash"></i></button>
        `;
        todoList.appendChild(li);
    });
    updateUI();
}

window.toggle = (id) => {
    tasks = tasks.map(t => t.id === id ? {...t, completed: !t.completed} : t);
    saveAndRender();
};

window.remove = (id) => {
    tasks = tasks.filter(t => t.id !== id);
    saveAndRender();
};

function updateUI() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const pending = total - completed;
    const pct = total === 0 ? 0 : Math.round((completed / total) * 100);

    progressFill.style.width = `${pct}%`;
    progressPercentage.innerText = `${pct}%`;
    statsText.innerText = `Você tem ${pending} tarefa${pending !== 1 ? 's' : ''} pendente${pending !== 1 ? 's' : ''}.`;
}

filterBtns.forEach(btn => {
    btn.onclick = () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        render();
    };
});

clearCompletedBtn.onclick = () => {
    tasks = tasks.filter(t => !t.completed);
    saveAndRender();
};

function saveAndRender() {
    localStorage.setItem('focusTasks', JSON.stringify(tasks));
    render();
}