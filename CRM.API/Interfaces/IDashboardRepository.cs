using CRM.API.DTOs.Dashboard;

namespace CRM.API.Interfaces
{
    public interface IDashboardRepository
    {
        Task<DashboardSummaryDto> GetSummaryAsync();
    }
}
