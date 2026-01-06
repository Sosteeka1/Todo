import { getTodos, saveTodos } from './storage.js';

export function initApp() {
  const app = document.getElementById('app');
  let todos = getTodos();

  app.innerHTML = ''; 

  const header = document.createElement('h1');
  header.className = 'todo-header';
  header.textContent = 'To‑Do List ';

  const icon = document.createElement('img');
  icon.src = './src/images/to-do-list.png';
  icon.alt = 'to-do-icon';
  icon.className = 'todo-icon';
  header.appendChild(icon);

  const inputArea = document.createElement('div');
  inputArea.className = 'input-area';

  const input = document.createElement('input');
  input.id = 'todo-input';
  input.type = 'text';
  input.placeholder = 'Add new task';

  const addBtn = document.createElement('button');
  addBtn.id = 'add-btn';
  addBtn.className = "a-btn";
  addBtn.textContent = 'Add';

  inputArea.append(input, addBtn);

  const listEl = document.createElement('ul');
  listEl.id = 'todo-list';


  app.append(header, inputArea, listEl);

  
  function renderTodos() {
    listEl.innerHTML = '';
    
    todos.forEach((todo, index) => {
      const li = document.createElement('li');
      li.className = todo.done ? 'done' : '';

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.id = todo.checkbox;
      checkbox.checked = todo.done;
      checkbox.className = 'todo-checkbox';

     
      const textSpan = document.createElement('span');
      textSpan.textContent = todo.text;
      textSpan.style.flexGrow = "1";

     
      li.addEventListener('click', () => {
        todos[index].done = !todos[index].done;
        saveTodos(todos);
        renderTodos();
      });

    
      checkbox.addEventListener('click', (e) => {
        e.stopPropagation();
        todos[index].done = !todos[index].done;
        saveTodos(todos);
        renderTodos();
      });

      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Done';
      removeBtn.className = 'remove-btn';
      removeBtn.addEventListener('click', (e) => {
        e.stopPropagation(); 
        todos.splice(index, 1);
        saveTodos(todos);
        renderTodos();
      });

     
      li.append(checkbox, textSpan, removeBtn);
      listEl.appendChild(li);
    });
  }


  addBtn.addEventListener('click', () => {
    const text = input.value.trim();
    if (!text) return;
    todos.unshift({ text, done: false });
    input.value = '';
    saveTodos(todos);
    renderTodos();
  });

  renderTodos();
}