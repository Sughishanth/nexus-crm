using CRM.API.Data;
using CRM.API.DTOs.Deal;
using CRM.API.Interfaces;
using CRM.API.Models;
using Microsoft.EntityFrameworkCore;

namespace CRM.API.Repositories
{
    public class DealRepository : IDealRepository
    {
        private readonly AppDbContext _context;

        public DealRepository(AppDbContext context)
        {
            _context = context;
        }

        private static DealResponseDto ToDto(Deal d) => new()
        {
            Id = d.Id,
            Title = d.Title,
            Amount = d.Amount,
            Stage = d.Stage,
            Probability = d.Probability,
            ExpectedCloseDate = d.ExpectedCloseDate,
            ClosedDate = d.ClosedDate,
            Notes = d.Notes,
            CustomerId = d.CustomerId,
            CustomerName = d.Customer?.FullName,
            AssignedUserId = d.AssignedUserId,
            AssignedUserName = d.AssignedUser?.FullName,
            CreatedAt = d.CreatedAt,
            UpdatedAt = d.UpdatedAt
        };

        public async Task<IEnumerable<DealResponseDto>> GetAllAsync(string? stage, int? customerId)
        {
            var query = _context.Deals
                .Include(d => d.Customer)
                .Include(d => d.AssignedUser)
                .AsQueryable();

            if (!string.IsNullOrWhiteSpace(stage))
                query = query.Where(d => d.Stage == stage);

            if (customerId.HasValue)
                query = query.Where(d => d.CustomerId == customerId);

            var deals = await query.OrderByDescending(d => d.CreatedAt).ToListAsync();
            return deals.Select(ToDto);
        }

        public async Task<DealResponseDto?> GetByIdAsync(int id)
        {
            var deal = await _context.Deals
                .Include(d => d.Customer)
                .Include(d => d.AssignedUser)
                .FirstOrDefaultAsync(d => d.Id == id);

            return deal == null ? null : ToDto(deal);
        }

        public async Task<DealResponseDto> CreateAsync(CreateDealDto dto)
        {
            var deal = new Deal
            {
                Title = dto.Title,
                Amount = dto.Amount,
                Stage = string.IsNullOrWhiteSpace(dto.Stage) ? "Prospecting" : dto.Stage,
                Probability = dto.Probability,
                ExpectedCloseDate = dto.ExpectedCloseDate,
                Notes = dto.Notes,
                CustomerId = dto.CustomerId,
                AssignedUserId = dto.AssignedUserId,
                CreatedAt = DateTime.UtcNow
            };

            _context.Deals.Add(deal);
            await _context.SaveChangesAsync();

            return (await GetByIdAsync(deal.Id))!;
        }

        public async Task<DealResponseDto?> UpdateAsync(int id, UpdateDealDto dto)
        {
            var deal = await _context.Deals.FirstOrDefaultAsync(d => d.Id == id);
            if (deal == null) return null;

            deal.Title = dto.Title;
            deal.Amount = dto.Amount;
            deal.Stage = dto.Stage;
            deal.Probability = dto.Probability;
            deal.ExpectedCloseDate = dto.ExpectedCloseDate;
            deal.ClosedDate = dto.ClosedDate;
            deal.Notes = dto.Notes;
            deal.AssignedUserId = dto.AssignedUserId;
            deal.UpdatedAt = DateTime.UtcNow;

            if (dto.Stage is "Won" or "Lost" && deal.ClosedDate == null)
                deal.ClosedDate = DateTime.UtcNow;

            await _context.SaveChangesAsync();
            return await GetByIdAsync(id);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            var deal = await _context.Deals.FirstOrDefaultAsync(d => d.Id == id);
            if (deal == null) return false;

            _context.Deals.Remove(deal);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}
