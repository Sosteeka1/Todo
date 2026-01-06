export function getTodos() {
  const saved = localStorage.getItem('todos');
  return saved ? JSON.parse(saved) : [];
}

export function saveTodos(todos) {
  localStorage.setItem('todos', JSON.stringify(todos));
}
