using Microsoft.AspNetCore.Mvc;
using TodoApi.DTOs;
using TodoApi.Services.Interfaces;

namespace TodoApi.Controllers
{
    /// <summary>
    /// Manages Todo items — CRUD + toggle completed status.
    /// </summary>
    [ApiController]
    [Route("api/todos")]
    [Produces("application/json")]
    public class TodoController : ControllerBase
    {
        private readonly ITodoService _service;

        public TodoController(ITodoService service)
        {
            _service = service;
        }

        // ─── GET /api/todos ──────────────────────────────────────────────────

        /// <summary>Get all todos.</summary>
        /// <response code="200">Returns the list of todos.</response>
        [HttpGet]
        [ProducesResponseType(typeof(ApiResponse<IEnumerable<TodoResponseDto>>), StatusCodes.Status200OK)]
        public async Task<IActionResult> GetAll()
        {
            var todos = await _service.GetAllTodosAsync();
            return Ok(new ApiResponse<IEnumerable<TodoResponseDto>>
            {
                Success = true,
                Message = "Todos retrieved successfully.",
                Data = todos
            });
        }

        // ─── GET /api/todos/{id} ─────────────────────────────────────────────

        /// <summary>Get a single todo by ID.</summary>
        /// <response code="200">Todo found.</response>
        /// <response code="404">Todo not found.</response>
        [HttpGet("{id:int}")]
        [ProducesResponseType(typeof(ApiResponse<TodoResponseDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status404NotFound)]
        public async Task<IActionResult> GetById(int id)
        {
            var todo = await _service.GetTodoByIdAsync(id);
            if (todo == null)
                return NotFound(new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Todo with ID {id} was not found.",
                    Data = null
                });

            return Ok(new ApiResponse<TodoResponseDto>
            {
                Success = true,
                Message = "Todo retrieved successfully.",
                Data = todo
            });
        }

        // ─── POST /api/todos ─────────────────────────────────────────────────

        /// <summary>Create a new todo.</summary>
        /// <response code="201">Todo created successfully.</response>
        /// <response code="400">Validation error.</response>
        [HttpPost]
        [ProducesResponseType(typeof(ApiResponse<TodoResponseDto>), StatusCodes.Status201Created)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> Create([FromBody] CreateTodoDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(new ApiResponse<object>
                {
                    Success = false,
                    Message = "Validation failed.",
                    Data = ModelState.Values
                        .SelectMany(v => v.Errors)
                        .Select(e => e.ErrorMessage)
                });

            var created = await _service.CreateTodoAsync(dto);
            return CreatedAtAction(
                nameof(GetById),
                new { id = created.Id },
                new ApiResponse<TodoResponseDto>
                {
                    Success = true,
                    Message = "Todo created successfully.",
                    Data = created
                });
        }

        // ─── PUT /api/todos/{id} ─────────────────────────────────────────────

        /// <summary>Update an existing todo.</summary>
        /// <response code="200">Todo updated successfully.</response>
        /// <response code="400">Validation error.</response>
        /// <response code="404">Todo not found.</response>
        [HttpPut("{id:int}")]
        [ProducesResponseType(typeof(ApiResponse<TodoResponseDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status400BadRequest)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateTodoDto dto)
        {
            if (!ModelState.IsValid)
                return BadRequest(new ApiResponse<object>
                {
                    Success = false,
                    Message = "Validation failed.",
                    Data = ModelState.Values
                        .SelectMany(v => v.Errors)
                        .Select(e => e.ErrorMessage)
                });

            var updated = await _service.UpdateTodoAsync(id, dto);
            if (updated == null)
                return NotFound(new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Todo with ID {id} was not found.",
                    Data = null
                });

            return Ok(new ApiResponse<TodoResponseDto>
            {
                Success = true,
                Message = "Todo updated successfully.",
                Data = updated
            });
        }

        // ─── DELETE /api/todos/{id} ──────────────────────────────────────────

        /// <summary>Delete a todo.</summary>
        /// <response code="204">Todo deleted.</response>
        /// <response code="404">Todo not found.</response>
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _service.DeleteTodoAsync(id);
            if (!deleted)
                return NotFound(new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Todo with ID {id} was not found.",
                    Data = null
                });

            return NoContent();
        }

        // ─── PATCH /api/todos/{id}/toggle ────────────────────────────────────

        /// <summary>Toggle the completed status of a todo (true → false, false → true).</summary>
        /// <response code="200">Status toggled.</response>
        /// <response code="404">Todo not found.</response>
        [HttpPatch("{id:int}/toggle")]
        [ProducesResponseType(typeof(ApiResponse<TodoResponseDto>), StatusCodes.Status200OK)]
        [ProducesResponseType(typeof(ApiResponse<object>), StatusCodes.Status404NotFound)]
        public async Task<IActionResult> Toggle(int id)
        {
            var toggled = await _service.ToggleTodoStatusAsync(id);
            if (toggled == null)
                return NotFound(new ApiResponse<object>
                {
                    Success = false,
                    Message = $"Todo with ID {id} was not found.",
                    Data = null
                });

            return Ok(new ApiResponse<TodoResponseDto>
            {
                Success = true,
                Message = $"Todo marked as {(toggled.IsCompleted ? "completed" : "active")}.",
                Data = toggled
            });
        }
    }

    // ─── Shared response wrapper ─────────────────────────────────────────────

    public class ApiResponse<T>
    {
        public bool Success { get; set; }
        public string Message { get; set; } = string.Empty;
        public T? Data { get; set; }
    }
}
