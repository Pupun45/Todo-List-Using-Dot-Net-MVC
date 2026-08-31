using TodoApi.DTOs;
using TodoApi.Models;
using TodoApi.Repositories.Interfaces;
using TodoApi.Services.Interfaces;

namespace TodoApi.Services
{
    public class TodoService : ITodoService
    {
        private readonly ITodoRepository _repository;

        public TodoService(ITodoRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<TodoResponseDto>> GetAllTodosAsync()
        {
            var todos = await _repository.GetAllAsync();
            return todos.Select(MapToResponseDto);
        }

        public async Task<TodoResponseDto?> GetTodoByIdAsync(int id)
        {
            var todo = await _repository.GetByIdAsync(id);
            return todo == null ? null : MapToResponseDto(todo);
        }

        public async Task<TodoResponseDto> CreateTodoAsync(CreateTodoDto dto)
        {
            ValidatePriority(dto.Priority);

            var todo = new Todo
            {
                Title = dto.Title.Trim(),
                Description = dto.Description?.Trim(),
                Priority = dto.Priority,
                DueDate = dto.DueDate,
                IsCompleted = false,
                CreatedAt = DateTime.UtcNow
            };

            var created = await _repository.CreateAsync(todo);
            return MapToResponseDto(created);
        }

        public async Task<TodoResponseDto?> UpdateTodoAsync(int id, UpdateTodoDto dto)
        {
            ValidatePriority(dto.Priority);

            var todo = await _repository.GetByIdAsync(id);
            if (todo == null) return null;

            todo.Title = dto.Title.Trim();
            todo.Description = dto.Description?.Trim();
            todo.Priority = dto.Priority;
            todo.DueDate = dto.DueDate;
            todo.IsCompleted = dto.IsCompleted;
            todo.UpdatedAt = DateTime.UtcNow;

            var updated = await _repository.UpdateAsync(todo);
            return MapToResponseDto(updated);
        }

        public async Task<bool> DeleteTodoAsync(int id)
        {
            return await _repository.DeleteAsync(id);
        }

        public async Task<TodoResponseDto?> ToggleTodoStatusAsync(int id)
        {
            var todo = await _repository.GetByIdAsync(id);
            if (todo == null) return null;

            todo.IsCompleted = !todo.IsCompleted;
            todo.UpdatedAt = DateTime.UtcNow;

            var updated = await _repository.UpdateAsync(todo);
            return MapToResponseDto(updated);
        }

        // ─── Private Helpers ────────────────────────────────────────────────

        private static TodoResponseDto MapToResponseDto(Todo todo)
        {
            return new TodoResponseDto
            {
                Id = todo.Id,
                Title = todo.Title,
                Description = todo.Description,
                IsCompleted = todo.IsCompleted,
                Priority = todo.Priority,
                DueDate = todo.DueDate,
                CreatedAt = todo.CreatedAt,
                UpdatedAt = todo.UpdatedAt
            };
        }

        private static void ValidatePriority(string priority)
        {
            var validPriorities = new[] { "Low", "Medium", "High" };
            if (!validPriorities.Contains(priority))
                throw new ArgumentException($"Priority must be one of: {string.Join(", ", validPriorities)}.");
        }
    }
}
