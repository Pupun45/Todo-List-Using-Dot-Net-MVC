using TodoApi.DTOs;

namespace TodoApi.Services.Interfaces
{
    public interface ITodoService
    {
        Task<IEnumerable<TodoResponseDto>> GetAllTodosAsync();
        Task<TodoResponseDto?> GetTodoByIdAsync(int id);
        Task<TodoResponseDto> CreateTodoAsync(CreateTodoDto dto);
        Task<TodoResponseDto?> UpdateTodoAsync(int id, UpdateTodoDto dto);
        Task<bool> DeleteTodoAsync(int id);
        Task<TodoResponseDto?> ToggleTodoStatusAsync(int id);
    }
}
