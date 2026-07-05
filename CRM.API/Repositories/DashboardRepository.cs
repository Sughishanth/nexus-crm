using CRM.API.Data;
using CRM.API.DTOs.Dashboard;
using CRM.API.Interfaces;
using Microsoft.EntityFrameworkCore;

namespace CRM.API.Repositories
{
    public class DashboardRepository : IDashboardRepository
    {
        private readonly AppDbContext _context;

        public DashboardRepository(AppDbContext context)
        {
            _context = context;
        }

        public async Task<DashboardSummaryDto> GetSummaryAsync()
        {
            var totalLeads = await _context.Leads.CountAsync();
            var totalCustomers = await _context.Customers.CountAsync();
            var deals = await _context.Deals.ToListAsync();

            var totalDeals = deals.Count;
            var totalDealValue = deals.Sum(d => d.Amount);
            var wonDeals = deals.Where(d => d.Stage == "Won").ToList();
            var lostDeals = deals.Where(d => d.Stage == "Lost").ToList();
            var openDeals = deals.Where(d => d.Stage != "Won" && d.Stage != "Lost").ToList();

            var leadsByStatus = await _context.Leads
                .GroupBy(l => l.Status)
                .Select(g => new { Status = g.Key, Count = g.Count() })
                .ToListAsync();

            var dealsByStage = deals
                .GroupBy(d => d.Stage)
                .Select(g => new { Stage = g.Key, Count = g.Count() })
                .ToList();

            return new DashboardSummaryDto
            {
                TotalLeads = totalLeads,
                TotalCustomers = totalCustomers,
                TotalDeals = totalDeals,
                TotalDealValue = totalDealValue,
                WonDealValue = wonDeals.Sum(d => d.Amount),
                WonDealsCount = wonDeals.Count,
                LostDealsCount = lostDeals.Count,
                OpenDealsCount = openDeals.Count,
                LeadsByStatus = leadsByStatus.ToDictionary(x => x.Status, x => x.Count),
                DealsByStage = dealsByStage.ToDictionary(x => x.Stage, x => x.Count)
            };
        }
    }
}
