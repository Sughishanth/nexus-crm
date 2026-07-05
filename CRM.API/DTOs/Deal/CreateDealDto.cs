using System.ComponentModel.DataAnnotations;

namespace CRM.API.DTOs.Deal
{
    public class CreateDealDto
    {
        [Required, MaxLength(150)]
        public string Title { get; set; } = string.Empty;

        [Required]
        public decimal Amount { get; set; }

        [MaxLength(30)]
        public string Stage { get; set; } = "Prospecting";

        [Range(0, 100)]
        public int Probability { get; set; } = 10;

        public DateTime? ExpectedCloseDate { get; set; }

        public string? Notes { get; set; }

        [Required]
        public int CustomerId { get; set; }

        public int? AssignedUserId { get; set; }
    }
}
