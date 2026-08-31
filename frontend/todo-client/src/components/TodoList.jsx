import TodoItem from './TodoItem';

/**
 * Renders the filtered list of todos or an empty state message.
 */
function TodoList({ todos, onToggle, onEdit, onDelete }) {
  if (todos.length === 0) {
    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">📋</div>
        <h3 className="empty-title">No todos found</h3>
        <p className="empty-subtitle">
          Add a new todo above or adjust your filters.
        </p>
      </div>
    );
  }

  return (
    <div className="todo-list" role="list" aria-label="Todo items">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default TodoList;
