using CRM.API.DTOs.Lead;

namespace CRM.API.Interfaces
{
    public interface ILeadRepository
    {
        Task<IEnumerable<LeadResponseDto>> GetAllAsync(string? status, int? assignedUserId);
        Task<LeadResponseDto?> GetByIdAsync(int id);
        Task<LeadResponseDto> CreateAsync(CreateLeadDto dto);
        Task<LeadResponseDto?> UpdateAsync(int id, UpdateLeadDto dto);
        Task<bool> DeleteAsync(int id);
        Task<LeadResponseDto?> ConvertToCustomerAsync(int id);
    }
}
