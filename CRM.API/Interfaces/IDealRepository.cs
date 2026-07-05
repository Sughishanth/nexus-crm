using CRM.API.DTOs.Deal;

namespace CRM.API.Interfaces
{
    public interface IDealRepository
    {
        Task<IEnumerable<DealResponseDto>> GetAllAsync(string? stage, int? customerId);
        Task<DealResponseDto?> GetByIdAsync(int id);
        Task<DealResponseDto> CreateAsync(CreateDealDto dto);
        Task<DealResponseDto?> UpdateAsync(int id, UpdateDealDto dto);
        Task<bool> DeleteAsync(int id);
    }
}
