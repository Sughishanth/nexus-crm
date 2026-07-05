namespace CRM.API.DTOs.Deal
{
    public class DealResponseDto
    {
        public int Id { get; set; }
        public string Title { get; set; } = string.Empty;
        public decimal Amount { get; set; }
        public string Stage { get; set; } = string.Empty;
        public int Probability { get; set; }
        public DateTime? ExpectedCloseDate { get; set; }
        public DateTime? ClosedDate { get; set; }
        public string? Notes { get; set; }
        public int CustomerId { get; set; }
        public string? CustomerName { get; set; }
        public int? AssignedUserId { get; set; }
        public string? AssignedUserName { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime? UpdatedAt { get; set; }
    }
}
