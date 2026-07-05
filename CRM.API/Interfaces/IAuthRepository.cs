using CRM.API.DTOs.Auth;

namespace CRM.API.Interfaces
{
    public interface IAuthRepository
    {
        Task<AuthResponseDto?> RegisterAsync(RegisterDto dto);
        Task<AuthResponseDto?> LoginAsync(LoginDto dto);
        Task<bool> EmailExistsAsync(string email);
    }
}
