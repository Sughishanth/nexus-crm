using CRM.API.Data;
using CRM.API.DTOs.Lead;
using CRM.API.Interfaces;
using CRM.API.Models;
using Microsoft.EntityFrameworkCore;

namespace CRM.API.Repositories
{
    public class LeadRepository : ILeadRepository
    {
        private readonly AppDbContext _context;

        public LeadRepository(AppDbContext context)
        {
            _context = context;
        }

        private static LeadResponseDto ToDto(Lead l) => new()
        {
            Id = l.Id,
            FullName = l.FullName,
            Email = l.Email,
            Phone = l.Phone,
            CompanyName = l.CompanyName,
            Status = l.Status,
            Source = l.Source,
            Notes = l.Notes,
            AssignedUserId = l.AssignedUserId,
            AssignedUserName = l.AssignedUser?.FullName,
            CreatedAt = l.CreatedAt,
            UpdatedAt = l.UpdatedAt
        };

        public async Task<IEnumerable<LeadResponseDto>> GetAllAsync(string? status, int? assignedUserId)
        {
            var query = _context.Leads.Include(l => l.AssignedUser).AsQueryable();

            if (!string.IsNullOrWhiteSpace(status))
                query = query.Where(l => l.Status == status);

            if (assignedUserId.HasValue)
                query = query.Where(l => l.AssignedUserId == assignedUserId);

            var leads = await query.OrderByDescending(l => l.CreatedAt).ToListAsync();
            return leads.Select(ToDto);
        }

        public async Task<LeadResponseDto?> GetByIdAsync(int id)
        {
            var lead = await _context.Leads
                .Include(l => l.AssignedUser)
                .FirstOrDefaultAsync(l => l.Id == id);

            return lead == null ? null : ToDto(lead);
        }

        public async Task<LeadResponseDto> CreateAsync(CreateLeadDto dto)
        {
            var lead = new Lead
            {
                FullName = dto.FullName,
                Email = dto.Email,
                Phone = dto.Phone,
                CompanyName = dto.CompanyName,
                Source = dto.Source,
                Notes = dto.Notes,
                AssignedUserId = dto.AssignedUserId,
                Status = "New",
                CreatedAt = DateTime.UtcNow
            };

            _context.Leads.Add(lead);
            await _context.SaveChangesAsync();

            return (await GetByIdAsync(lead.Id))!;
        }

        public async Task<LeadResponseDto?> UpdateAsync(int id, UpdateLeadDto dto)
        {
            var lead = await _context.Leads.FirstOrDefaultAsync(l => l.Id == id);
            if (lead == null) return null;

            lead.FullName = dto.FullName;
            lead.Email = dto.Email;
            lead.Phone = dto.Phone;
            lead.CompanyName = dto.CompanyName;
            lead.Status = dto.Status;
            lead.Source = dto.Source;
            lead.Notes = dto.Notes;
            lead.AssignedUserId = dto.AssignedUserId;
            lead.UpdatedAt = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return await GetByIdAsync(id);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var lead = await _context.Leads.FirstOrDefaultAsync(l => l.Id == id);
            if (lead == null) return false;

            _context.Leads.Remove(lead);
            await _context.SaveChangesAsync();
            return true;
        }

        public async Task<LeadResponseDto?> ConvertToCustomerAsync(int id)
        {
            var lead = await _context.Leads
                .Include(l => l.Customer)
                .FirstOrDefaultAsync(l => l.Id == id);

            if (lead == null) return null;
            if (lead.Customer != null) return ToDto(lead); // already converted

            var customer = new Customer
            {
                FullName = lead.FullName,
                Email = lead.Email,
                Phone = lead.Phone,
                CompanyName = lead.CompanyName,
                Status = "Active",
                LeadId = lead.Id,
                CreatedAt = DateTime.UtcNow
            };

            lead.Status = "Converted";
            lead.UpdatedAt = DateTime.UtcNow;

            _context.Customers.Add(customer);
            await _context.SaveChangesAsync();

            return await GetByIdAsync(id);
        }
    }
}
