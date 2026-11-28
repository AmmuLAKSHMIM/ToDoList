// Selectors
const todoInput = document.getElementById('todo-input');
const addBtn = document.getElementById('add-btn');
const todoList = document.getElementById('todo-list');

// Event Listeners
document.addEventListener('DOMContentLoaded', getTodos);
addBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

// Functions

// 1. Add a new To-Do item
function addTodo() {
    const todoText = todoInput.value.trim();
    if (todoText === "") return;

    const todoId = Date.now().toString(); // unique ID for tracking
    const todoObj = { id: todoId, text: todoText, completed: false };

    createTodoElement(todoObj);
    saveLocalTodos(todoObj);

    todoInput.value = "";
}

// 2. DOM creation for standardizing code
function createTodoElement(todo) {
    // Create LI wrapper
    const todoItem = document.createElement('li');
    todoItem.classList.add('todo-item');
    todoItem.dataset.id = todo.id;
    if (todo.completed) {
        todoItem.classList.add('completed');
    }

    // Left content container (handles clicking to complete)
    const todoContent = document.createElement('div');
    todoContent.classList.add('todo-content');
    todoContent.addEventListener('click', () => toggleComplete(todo.id, todoItem));

    // Tick circle
    const checkBtn = document.createElement('div');
    checkBtn.classList.add('check-btn');

    // Text
    const textSpan = document.createElement('span');
    textSpan.classList.add('todo-text');
    textSpan.innerText = todo.text;

    todoContent.appendChild(checkBtn);
    todoContent.appendChild(textSpan);

    // Delete button
    const deleteBtn = document.createElement('button');
    deleteBtn.classList.add('delete-btn');
    deleteBtn.innerHTML = '&#128465;'; // Trash bin icon
    deleteBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevents completion trigger when deleting
        deleteTodo(todo.id, todoItem);
    });

    // Put it all together
    todoItem.appendChild(todoContent);
    todoItem.appendChild(deleteBtn);
    todoList.appendChild(todoItem);
}

// 3. Toggle Complete State
function toggleComplete(id, element) {
    element.classList.toggle('completed');
    
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos = todos.map(todo => {
        if (todo.id === id) {
            return { ...todo, completed: !todo.completed };
        }
        return todo;
            });
    localStorage.setItem('todos', JSON.stringify(todos));
}

// 4. Delete To-Do item with animation
function deleteTodo(id, element) {
    element.classList.add('fall');
    
    // Wait for the exit animation to finish before removing from DOM
    element.addEventListener('animationend', () => {
        element.remove();
        removeLocalTodo(id);
    });
}

// --- LOCAL STORAGE UTILITIES ---

function saveLocalTodos(todo) {
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
}

function getTodos() {
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos.forEach(todo => createTodoElement(todo));
}

function removeLocalTodo(id) {
    let todos = JSON.parse(localStorage.getItem('todos')) || [];
    todos = todos.filter(todo => todo.id !== id);
    localStorage.setItem('todos', JSON.stringify(todos));
}