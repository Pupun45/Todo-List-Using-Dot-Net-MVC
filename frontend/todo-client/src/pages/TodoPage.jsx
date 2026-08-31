import { useState, useMemo } from 'react';
import { useTodos } from '../hooks/useTodos';
import TodoForm from '../components/TodoForm';
import TodoList from '../components/TodoList';
import TodoFilter from '../components/TodoFilter';
import Loading from '../components/Loading';

/**
 * Main todo page — orchestrates state, filtering, and CRUD.
 */
function TodoPage() {
  const { todos, loading, error, stats, addTodo, editTodo, removeTodo, toggle } = useTodos();

  const [editingTodo, setEditingTodo] = useState(null);
  const [filter, setFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [notification, setNotification] = useState(null);

  // ─── Show brief notification ──────────────────────────────────────────────

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // ─── Filter todos ─────────────────────────────────────────────────────────

  const filteredTodos = useMemo(() => {
    return todos.filter((todo) => {
      const matchesStatus =
        filter === 'all' ||
        (filter === 'active' && !todo.isCompleted) ||
        (filter === 'completed' && todo.isCompleted);

      const matchesPriority =
        priorityFilter === 'all' || todo.priority === priorityFilter;

      const q = searchQuery.toLowerCase();
      const matchesSearch =
        !q ||
        todo.title.toLowerCase().includes(q) ||
        (todo.description && todo.description.toLowerCase().includes(q));

      return matchesStatus && matchesPriority && matchesSearch;
    });
  }, [todos, filter, priorityFilter, searchQuery]);

  // ─── Handlers ─────────────────────────────────────────────────────────────

  const handleSubmit = async (data) => {
    if (editingTodo) {
      const result = await editTodo(editingTodo.id, data);
      if (result.success) {
        setEditingTodo(null);
        showNotification('Todo updated successfully!');
      }
      return result;
    } else {
      const result = await addTodo(data);
      if (result.success) showNotification('Todo added successfully!');
      return result;
    }
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = async (id) => {
    const result = await removeTodo(id);
    if (result.success) showNotification('Todo deleted.', 'info');
    else showNotification(result.message, 'error');
  };

  const handleToggle = async (id) => {
    await toggle(id);
  };

  return (
    <div className="page">
      {/* Notification toast */}
      {notification && (
        <div className={`toast toast-${notification.type}`} role="status" aria-live="polite">
          {notification.message}
        </div>
      )}

      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <div className="header-brand">
            <span className="brand-icon" aria-hidden="true">✅</span>
            <div>
              <h1 className="header-title">Todo List</h1>
              <p className="header-subtitle">Manage your daily tasks</p>
            </div>
          </div>

          {/* Statistics */}
          <div className="stats-bar" role="region" aria-label="Task statistics">
            <div className="stat-item">
              <span className="stat-number">{stats.total}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item">
              <span className="stat-number stat-active">{stats.active}</span>
              <span className="stat-label">Active</span>
            </div>
            <div className="stat-divider" aria-hidden="true" />
            <div className="stat-item">
              <span className="stat-number stat-completed">{stats.completed}</span>
              <span className="stat-label">Completed</span>
            </div>
          </div>
        </div>
      </header>

      <main className="page-main">
        <div className="layout-grid">
          {/* Left Column — Add / Edit Form */}
          <aside className="layout-sidebar" aria-label={editingTodo ? 'Edit todo' : 'Add new todo'}>
            <div className="sticky-form-wrapper">
              <TodoForm
                onSubmit={handleSubmit}
                editingTodo={editingTodo}
                onCancelEdit={() => setEditingTodo(null)}
              />
            </div>
          </aside>

          {/* Right Column — Task List & Filters */}
          <section className="layout-content" aria-label="Todo list and filters">
            {/* Filter bar */}
            <TodoFilter
              filter={filter}
              priorityFilter={priorityFilter}
              searchQuery={searchQuery}
              onFilterChange={setFilter}
              onPriorityChange={setPriorityFilter}
              onSearchChange={setSearchQuery}
            />

            {/* Todos list area */}
            {loading ? (
              <Loading message="Loading todos..." />
            ) : error ? (
              <div className="error-banner" role="alert">
                <span className="error-icon" aria-hidden="true">⚠️</span>
                <div>
                  <strong>Connection Error</strong>
                  <p>{error}</p>
                </div>
              </div>
            ) : (
              <>
                <div className="list-header">
                  <span className="list-count">
                    {filteredTodos.length} {filteredTodos.length === 1 ? 'task' : 'tasks'}
                    {filter !== 'all' && ` • ${filter}`}
                    {priorityFilter !== 'all' && ` • ${priorityFilter} priority`}
                  </span>
                </div>
                <TodoList
                  todos={filteredTodos}
                  onToggle={handleToggle}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </>
            )}
          </section>
        </div>
      </main>

      <footer className="page-footer">
        <p>Todo App — Built with React + ASP.NET Core + SQL Server</p>
      </footer>
    </div>
  );
}

export default TodoPage;
