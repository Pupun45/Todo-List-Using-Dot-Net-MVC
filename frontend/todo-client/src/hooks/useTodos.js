import { useState, useEffect, useCallback } from 'react';
import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
  toggleTodo,
} from '../services/todoApi';

/**
 * Custom hook that manages the complete todo state and operations.
 */
export function useTodos() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // ─── Load todos ───────────────────────────────────────────────────────────

  const loadTodos = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await getTodos();
      setTodos(data);
    } catch (err) {
      setError('Unable to load todos. Please check if the API is running.');
      console.error('Failed to load todos:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadTodos();
  }, [loadTodos]);

  // ─── Create todo ──────────────────────────────────────────────────────────

  const addTodo = useCallback(async (todoData) => {
    try {
      const created = await createTodo(todoData);
      setTodos((prev) => [created, ...prev]);
      return { success: true };
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to create todo.';
      return { success: false, message };
    }
  }, []);

  // ─── Update todo ──────────────────────────────────────────────────────────

  const editTodo = useCallback(async (id, todoData) => {
    try {
      const updated = await updateTodo(id, todoData);
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? updated : t))
      );
      return { success: true };
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to update todo.';
      return { success: false, message };
    }
  }, []);

  // ─── Delete todo ──────────────────────────────────────────────────────────

  const removeTodo = useCallback(async (id) => {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t.id !== id));
      return { success: true };
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to delete todo.';
      return { success: false, message };
    }
  }, []);

  // ─── Toggle status ────────────────────────────────────────────────────────

  const toggle = useCallback(async (id) => {
    try {
      const toggled = await toggleTodo(id);
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? toggled : t))
      );
      return { success: true };
    } catch (err) {
      const message =
        err.response?.data?.message || 'Failed to toggle todo status.';
      return { success: false, message };
    }
  }, []);

  // ─── Statistics ───────────────────────────────────────────────────────────

  const stats = {
    total: todos.length,
    active: todos.filter((t) => !t.isCompleted).length,
    completed: todos.filter((t) => t.isCompleted).length,
  };

  return {
    todos,
    loading,
    error,
    stats,
    loadTodos,
    addTodo,
    editTodo,
    removeTodo,
    toggle,
  };
}
