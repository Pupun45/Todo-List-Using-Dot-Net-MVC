import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE,
  headers: {
    'Content-Type': 'application/json',
  },
});

// ─── Helper: unwrap data from the ApiResponse<T> wrapper ─────────────────────
const unwrap = (response) => response.data;

// ─── Todo API Functions ───────────────────────────────────────────────────────

/**
 * Fetch all todos.
 * @returns {Promise<TodoResponseDto[]>}
 */
export const getTodos = async () => {
  const res = await api.get('/todos');
  return unwrap(res).data;
};

/**
 * Fetch a single todo by ID.
 * @param {number} id
 * @returns {Promise<TodoResponseDto>}
 */
export const getTodoById = async (id) => {
  const res = await api.get(`/todos/${id}`);
  return unwrap(res).data;
};

/**
 * Create a new todo.
 * @param {{ title: string, description?: string, priority: string, dueDate?: string }} todo
 * @returns {Promise<TodoResponseDto>}
 */
export const createTodo = async (todo) => {
  const res = await api.post('/todos', todo);
  return unwrap(res).data;
};

/**
 * Update an existing todo.
 * @param {number} id
 * @param {{ title: string, description?: string, priority: string, dueDate?: string, isCompleted: boolean }} todo
 * @returns {Promise<TodoResponseDto>}
 */
export const updateTodo = async (id, todo) => {
  const res = await api.put(`/todos/${id}`, todo);
  return unwrap(res).data;
};

/**
 * Delete a todo.
 * @param {number} id
 * @returns {Promise<void>}
 */
export const deleteTodo = async (id) => {
  await api.delete(`/todos/${id}`);
};

/**
 * Toggle the completed status of a todo.
 * @param {number} id
 * @returns {Promise<TodoResponseDto>}
 */
export const toggleTodo = async (id) => {
  const res = await api.patch(`/todos/${id}/toggle`);
  return unwrap(res).data;
};

export default api;
