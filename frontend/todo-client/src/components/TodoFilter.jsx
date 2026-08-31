/**
 * Filter bar — status tabs, priority dropdown, and search input.
 */
function TodoFilter({ filter, priorityFilter, searchQuery, onFilterChange, onPriorityChange, onSearchChange }) {
  const statusTabs = [
    { value: 'all', label: 'All' },
    { value: 'active', label: 'Active' },
    { value: 'completed', label: 'Completed' },
  ];

  const priorities = [
    { value: 'all', label: 'All Priorities' },
    { value: 'High', label: '🔴 High' },
    { value: 'Medium', label: '🟡 Medium' },
    { value: 'Low', label: '🟢 Low' },
  ];

  return (
    <div className="filter-bar">
      {/* Status tabs */}
      <div className="filter-tabs" role="tablist" aria-label="Todo status filter">
        {statusTabs.map((tab) => (
          <button
            key={tab.value}
            id={`filter-tab-${tab.value}`}
            role="tab"
            aria-selected={filter === tab.value}
            className={`filter-tab ${filter === tab.value ? 'active' : ''}`}
            onClick={() => onFilterChange(tab.value)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Priority dropdown */}
      <select
        id="priority-filter-select"
        className="priority-select"
        value={priorityFilter}
        onChange={(e) => onPriorityChange(e.target.value)}
        aria-label="Filter by priority"
      >
        {priorities.map((p) => (
          <option key={p.value} value={p.value}>
            {p.label}
          </option>
        ))}
      </select>

      {/* Search input */}
      <div className="search-wrapper">
        <span className="search-icon" aria-hidden="true">🔍</span>
        <input
          id="todo-search-input"
          type="search"
          className="search-input"
          placeholder="Search todos..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Search todos"
        />
      </div>
    </div>
  );
}

export default TodoFilter;
