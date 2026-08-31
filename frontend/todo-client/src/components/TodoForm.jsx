import { useState, useEffect } from 'react';

const PRIORITIES = ['Low', 'Medium', 'High'];

const defaultForm = {
  title: '',
  description: '',
  priority: 'Medium',
  dueDate: '',
};

/**
 * Add / Edit form for todos.
 * When `editingTodo` is provided it becomes an edit form, otherwise add form.
 */
function TodoForm({ onSubmit, editingTodo, onCancelEdit }) {
  const [form, setForm] = useState(defaultForm);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');

  // Populate form when editing
  useEffect(() => {
    if (editingTodo) {
      setForm({
        title: editingTodo.title,
        description: editingTodo.description || '',
        priority: editingTodo.priority,
        dueDate: editingTodo.dueDate
          ? editingTodo.dueDate.split('T')[0]
          : '',
      });
    } else {
      setForm(defaultForm);
    }
    setFormError('');
  }, [editingTodo]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    const payload = {
      title: form.title.trim(),
      description: form.description.trim() || null,
      priority: form.priority,
      dueDate: form.dueDate || null,
      ...(editingTodo ? { isCompleted: editingTodo.isCompleted } : {}),
    };

    setSubmitting(true);
    const result = await onSubmit(payload);
    setSubmitting(false);

    if (result?.success === false) {
      setFormError(result.message);
    } else {
      setForm(defaultForm);
    }
  };

  const handleCancel = () => {
    setForm(defaultForm);
    setFormError('');
    onCancelEdit?.();
  };

  const isEditing = Boolean(editingTodo);

  return (
    <div className={`form-card ${isEditing ? 'editing' : ''}`}>
      <h2 className="form-title">
        {isEditing ? '✏️ Update Todo' : '+ Add New Todo'}
      </h2>

      {formError && (
        <div className="form-error" role="alert">
          {formError}
        </div>
      )}

      <form id="todo-form" onSubmit={handleSubmit} noValidate>
        {/* Title */}
        <div className="form-group">
          <label htmlFor="todo-title" className="form-label">
            Title <span className="required">*</span>
          </label>
          <input
            id="todo-title"
            name="title"
            type="text"
            className="form-input"
            placeholder="What needs to be done?"
            value={form.title}
            onChange={handleChange}
            required
            minLength={3}
            maxLength={200}
            aria-required="true"
          />
        </div>

        {/* Description */}
        <div className="form-group">
          <label htmlFor="todo-description" className="form-label">
            Description
          </label>
          <textarea
            id="todo-description"
            name="description"
            className="form-input form-textarea"
            placeholder="Add more details (optional)..."
            value={form.description}
            onChange={handleChange}
            maxLength={1000}
            rows={3}
          />
        </div>

        {/* Priority + Due Date row */}
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="todo-priority" className="form-label">
              Priority
            </label>
            <select
              id="todo-priority"
              name="priority"
              className="form-input form-select"
              value={form.priority}
              onChange={handleChange}
            >
              {PRIORITIES.map((p) => (
                <option key={p} value={p}>
                  {p}
                </option>
              ))}
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="todo-due-date" className="form-label">
              Due Date
            </label>
            <input
              id="todo-due-date"
              name="dueDate"
              type="date"
              className="form-input"
              value={form.dueDate}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Actions */}
        <div className="form-actions">
          {isEditing && (
            <button
              id="cancel-edit-btn"
              type="button"
              className="btn btn-ghost"
              onClick={handleCancel}
            >
              Cancel
            </button>
          )}
          <button
            id="submit-todo-btn"
            type="submit"
            className="btn btn-primary"
            disabled={submitting || !form.title.trim()}
          >
            {submitting
              ? isEditing
                ? 'Updating...'
                : 'Adding...'
              : isEditing
              ? 'Update Todo'
              : '+ Add Todo'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default TodoForm;
