using CRM.API.DTOs.Customer;

namespace CRM.API.Interfaces
{
    public interface ICustomerRepository
    {
        Task<IEnumerable<CustomerResponseDto>> GetAllAsync(string? status);
        Task<CustomerResponseDto?> GetByIdAsync(int id);
        Task<CustomerResponseDto> CreateAsync(CreateCustomerDto dto);
        Task<CustomerResponseDto?> UpdateAsync(int id, UpdateCustomerDto dto);
        Task<bool> DeleteAsync(int id);
    }
}
