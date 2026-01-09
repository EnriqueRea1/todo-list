// Selectores
const todoInput = document.querySelector('.todo-input');
const todoButton = document.querySelector('.todo-button');
const todoList = document.querySelector('.todo-list');
const filterOption = document.querySelector('.filter-todo');
const tasksCounter = document.getElementById('tasks-counter');

// Event Listeners
document.addEventListener('DOMContentLoaded', getTodos);
todoButton.addEventListener('click', addTodo);
todoList.addEventListener('click', deleteCheck);
filterOption.addEventListener('change', filterTodo);

// Funciones

function addTodo(event) {
    event.preventDefault(); // Evitar recarga del form

    // Validación: No agregar vacíos
    if (todoInput.value.trim() === "") {
        alert("¡Escribe una tarea primero!");
        return;
    }

    // Crear DIV principal
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");

    // Crear LI
    const newTodo = document.createElement('li');
    newTodo.innerText = todoInput.value;
    newTodo.classList.add('todo-item');
    todoDiv.appendChild(newTodo);

    // Guardar en LocalStorage
    saveLocalTodos(todoInput.value);

    // Botón Completado
    const completedButton = document.createElement('button');
    completedButton.innerHTML = '<i class="fas fa-check"></i>';
    completedButton.classList.add("complete-btn");
    todoDiv.appendChild(completedButton);

    // Botón Eliminar
    const trashButton = document.createElement('button');
    trashButton.innerHTML = '<i class="fas fa-trash"></i>';
    trashButton.classList.add("trash-btn");
    todoDiv.appendChild(trashButton);

    // Agregar a la lista
    todoList.appendChild(todoDiv);

    // Limpiar input y actualizar contador
    todoInput.value = "";
    updateCounter();
}

function deleteCheck(e) {
    // Busca el elemento 'button' más cercano al lugar del clic
    const item = e.target.closest('button');

    // Si el clic no fue en un botón (o dentro de uno), no hacemos nada
    if (!item) return;

    const todo = item.parentElement;

    // ELIMINAR TAREA
    if (item.classList.contains("trash-btn")) {
        // Bonus: Confirmación
        if(confirm("¿Estás seguro de eliminar esta tarea?")) {
            todo.classList.add("fall");
            removeLocalTodos(todo);
            todo.addEventListener('transitionend', function() {
                todo.remove();
                updateCounter();
            });
        }
    }

    // MARCAR COMPLETADA
    if (item.classList.contains("complete-btn")) {
        todo.classList.toggle("completed");
        updateCounter();
    }
}

function filterTodo(e) {
    const todos = todoList.childNodes;
    todos.forEach(function(todo) {
        // Asegurarse de que es un elemento (nodo tipo 1)
        if (todo.nodeType === 1) { 
            switch (e.target.value) {
                case "all":
                    todo.style.display = "flex";
                    break;
                case "completed":
                    if (todo.classList.contains("completed")) {
                        todo.style.display = "flex";
                    } else {
                        todo.style.display = "none";
                    }
                    break;
                case "uncompleted":
                    if (!todo.classList.contains("completed")) {
                        todo.style.display = "flex";
                    } else {
                        todo.style.display = "none";
                    }
                    break;
            }
        }
    });
}

function updateCounter() {
    const todos = document.querySelectorAll('.todo');
    const pending = document.querySelectorAll('.todo:not(.completed)');
    tasksCounter.innerText = `Pendientes: ${pending.length}`;
}

// --- LOCAL STORAGE (Persistencia de datos) ---

function saveLocalTodos(todo) {
    let todos;
    if (localStorage.getItem('todos') === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));
    }
    todos.push(todo);
    localStorage.setItem('todos', JSON.stringify(todos));
}

function getTodos() {
    let todos;
    if (localStorage.getItem('todos') === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));
    }
    todos.forEach(function(todo) {
        // Recrear estructura HTML desde LocalStorage
        const todoDiv = document.createElement("div");
        todoDiv.classList.add("todo");

        const newTodo = document.createElement('li');
        newTodo.innerText = todo;
        newTodo.classList.add('todo-item');
        todoDiv.appendChild(newTodo);

        const completedButton = document.createElement('button');
        completedButton.innerHTML = '<i class="fas fa-check"></i>';
        completedButton.classList.add("complete-btn");
        todoDiv.appendChild(completedButton);

        const trashButton = document.createElement('button');
        trashButton.innerHTML = '<i class="fas fa-trash"></i>';
        trashButton.classList.add("trash-btn");
        todoDiv.appendChild(trashButton);

        todoList.appendChild(todoDiv);
    });
    updateCounter();
}

function removeLocalTodos(todo) {
    let todos;
    if (localStorage.getItem('todos') === null) {
        todos = [];
    } else {
        todos = JSON.parse(localStorage.getItem('todos'));
    }
    const todoIndex = todo.children[0].innerText;
    todos.splice(todos.indexOf(todoIndex), 1);
    localStorage.setItem('todos', JSON.stringify(todos));
}