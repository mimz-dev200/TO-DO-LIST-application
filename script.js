// 1. Grab our HTML elements using the DOM hooks
const todoInput = document.querySelector('#todo-input');
const addBtn = document.querySelector('#add-btn');
const taskList = document.querySelector('#task-list');

// 2. Load any saved tasks from local storage as soon as the page opens
document.addEventListener('DOMContentLoaded', loadTasks);

// 3. Event listener for the "Add" button
addBtn.addEventListener('click', addTask);

todoInput.addEventListener('keypress', function(e) {
    if (e.key === 'Enter') {
        addTask();
    }
});

function createTaskItem(taskText, completed = false) {
    const li = document.createElement('li');
    li.className = `task-item${completed ? ' completed' : ''}`;
    li.innerHTML = `
        <span>${taskText}</span>
        <button class="complete-btn" type="button">${completed ? '☑' : '☐'}</button>
        <button class="edit-btn" type="button">✍️ </button>
        <button class="delete-btn" type="button">🗑️</button>
    `;

    const completeButton = li.querySelector('.complete-btn');
    const editButton = li.querySelector('.edit-btn');
    const deleteButton = li.querySelector('.delete-btn');

    completeButton.addEventListener('click', function() {
        const isCompleted = li.classList.toggle('completed');
        completeButton.textContent = isCompleted ? '☑' : '☐';
        saveTasksToLocalStorage();
    });

    editButton.addEventListener('click', function() {
        const currentInput = li.querySelector('.edit-input');
        const span = li.querySelector('span');

        if (currentInput) {
            const newText = currentInput.value.trim();
            if (newText === '') {
                alert('Task text cannot be empty.');
                currentInput.focus();
                return;
            }
            const updatedSpan = document.createElement('span');
            updatedSpan.textContent = newText;
            currentInput.replaceWith(updatedSpan);
            editButton.textContent = '✍️';
            saveTasksToLocalStorage();
            return;
        }

        const input = document.createElement('input');
        input.type = 'text';
        input.className = 'edit-input';
        input.value = span.textContent;
        input.addEventListener('keypress', function(keyEvent) {
            if (keyEvent.key === 'Enter') {
                editButton.click();
            }
        });

        span.replaceWith(input);
        input.focus();
        editButton.textContent = '💾';
    });

    deleteButton.addEventListener('click', function() {
        li.remove();
        saveTasksToLocalStorage();
    });

    return li;
}

function addTask() {
    const taskText = todoInput.value.trim();

    if (taskText === '') {
        alert('Please type a task first!');
        return;
    }

    const taskItem = createTaskItem(taskText, false);
    taskList.appendChild(taskItem);
    saveTasksToLocalStorage();

    todoInput.value = '';
    todoInput.focus();
}

function saveTasksToLocalStorage() {
    const tasks = [];
    document.querySelectorAll('.task-item').forEach(taskItem => {
        const taskText = taskItem.querySelector('span')?.textContent.trim() || '';
        const completed = taskItem.classList.contains('completed');
        tasks.push({ text: taskText, completed });
    });
    localStorage.setItem('myTodoList', JSON.stringify(tasks));
}

function loadTasks() {
    const savedTasks = JSON.parse(localStorage.getItem('myTodoList')) || [];

    savedTasks.forEach(task => {
        const taskText = typeof task === 'string' ? task : task.text || '';
        const completed = typeof task === 'object' && task.completed;
        const taskItem = createTaskItem(taskText, completed);
        taskList.appendChild(taskItem);
    });
}

