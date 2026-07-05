using System.ComponentModel.DataAnnotations;

namespace CRM.API.DTOs.Deal
{
    public class UpdateDealDto
    {
        [Required, MaxLength(150)]
        public string Title { get; set; } = string.Empty;

        [Required]
        public decimal Amount { get; set; }

        [Required, MaxLength(30)]
        public string Stage { get; set; } = "Prospecting";

        [Range(0, 100)]
        public int Probability { get; set; }

        public DateTime? ExpectedCloseDate { get; set; }
        public DateTime? ClosedDate { get; set; }

        public string? Notes { get; set; }

        public int? AssignedUserId { get; set; }
    }
}
