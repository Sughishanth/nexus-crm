namespace CRM.API.DTOs.Dashboard
{
    public class DashboardSummaryDto
    {
        public int TotalLeads { get; set; }
        public int TotalCustomers { get; set; }
        public int TotalDeals { get; set; }
        public decimal TotalDealValue { get; set; }
        public decimal WonDealValue { get; set; }
        public int WonDealsCount { get; set; }
        public int LostDealsCount { get; set; }
        public int OpenDealsCount { get; set; }
        public Dictionary<string, int> LeadsByStatus { get; set; } = new();
        public Dictionary<string, int> DealsByStage { get; set; } = new();
    }
}
