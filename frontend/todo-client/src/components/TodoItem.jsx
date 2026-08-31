import { useState } from 'react';

const PRIORITY_CONFIG = {
  High: { label: 'High', className: 'priority-high', icon: '🔴' },
  Medium: { label: 'Medium', className: 'priority-medium', icon: '🟡' },
  Low: { label: 'Low', className: 'priority-low', icon: '🟢' },
};

function formatDate(dateStr) {
  if (!dateStr) return null;
  return new Date(dateStr).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

function isOverdue(dueDate, isCompleted) {
  if (!dueDate || isCompleted) return false;
  return new Date(dueDate) < new Date();
}

/**
 * Single todo card with complete/edit/delete actions.
 */
function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [toggling, setToggling] = useState(false);

  const priority = PRIORITY_CONFIG[todo.priority] || PRIORITY_CONFIG.Medium;
  const overdue = isOverdue(todo.dueDate, todo.isCompleted);

  const handleToggle = async () => {
    setToggling(true);
    await onToggle(todo.id);
    setToggling(false);
  };

  const handleDeleteClick = () => setConfirmDelete(true);
  const handleDeleteCancel = () => setConfirmDelete(false);
  const handleDeleteConfirm = () => {
    setConfirmDelete(false);
    onDelete(todo.id);
  };

  return (
    <article
      className={`todo-card ${todo.isCompleted ? 'completed' : ''} ${overdue ? 'overdue' : ''}`}
      aria-label={`Todo: ${todo.title}`}
    >
      {/* Delete confirmation overlay */}
      {confirmDelete && (
        <div className="confirm-overlay" role="dialog" aria-modal="true" aria-labelledby={`confirm-title-${todo.id}`}>
          <div className="confirm-box">
            <p id={`confirm-title-${todo.id}`} className="confirm-message">
              Are you sure you want to delete this todo?
            </p>
            <div className="confirm-actions">
              <button
                id={`cancel-delete-${todo.id}`}
                className="btn btn-ghost"
                onClick={handleDeleteCancel}
              >
                Cancel
              </button>
              <button
                id={`confirm-delete-${todo.id}`}
                className="btn btn-danger"
                onClick={handleDeleteConfirm}
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Card header */}
      <div className="todo-header">
        <button
          id={`toggle-todo-${todo.id}`}
          className={`toggle-btn ${todo.isCompleted ? 'checked' : ''}`}
          onClick={handleToggle}
          disabled={toggling}
          aria-label={todo.isCompleted ? 'Mark as active' : 'Mark as complete'}
          title={todo.isCompleted ? 'Mark as active' : 'Mark as complete'}
        >
          {todo.isCompleted ? '✓' : ''}
        </button>

        <div className="todo-title-wrapper">
          <h3 className="todo-title">{todo.title}</h3>
          {overdue && <span className="overdue-badge">Overdue</span>}
        </div>

        <span className={`priority-badge ${priority.className}`}>
          {priority.icon} {priority.label}
        </span>
      </div>

      {/* Description */}
      {todo.description && (
        <p className="todo-description">{todo.description}</p>
      )}

      {/* Meta info */}
      <div className="todo-meta">
        {todo.dueDate && (
          <span className={`meta-item ${overdue ? 'overdue-text' : ''}`}>
            📅 {formatDate(todo.dueDate)}
          </span>
        )}
        <span className="meta-item">
          🕐 {formatDate(todo.createdAt)}
        </span>
        {todo.updatedAt && (
          <span className="meta-item">
            ✏️ {formatDate(todo.updatedAt)}
          </span>
        )}
        <span className={`status-badge ${todo.isCompleted ? 'status-completed' : 'status-active'}`}>
          {todo.isCompleted ? 'Completed' : 'Active'}
        </span>
      </div>

      {/* Action buttons */}
      <div className="todo-actions">
        <button
          id={`edit-todo-${todo.id}`}
          className="btn btn-sm btn-outline"
          onClick={() => onEdit(todo)}
          aria-label={`Edit ${todo.title}`}
        >
          ✏️ Edit
        </button>
        <button
          id={`delete-todo-${todo.id}`}
          className="btn btn-sm btn-danger-outline"
          onClick={handleDeleteClick}
          aria-label={`Delete ${todo.title}`}
        >
          🗑️ Delete
        </button>
      </div>
    </article>
  );
}

export default TodoItem;
