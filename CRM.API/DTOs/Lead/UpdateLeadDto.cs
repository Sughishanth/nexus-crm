using System.ComponentModel.DataAnnotations;

namespace CRM.API.DTOs.Lead
{
    public class UpdateLeadDto
    {
        [Required, MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required, EmailAddress, MaxLength(150)]
        public string Email { get; set; } = string.Empty;

        [MaxLength(20)]
        public string? Phone { get; set; }

        [MaxLength(100)]
        public string? CompanyName { get; set; }

        [Required, MaxLength(30)]
        public string Status { get; set; } = "New";

        [MaxLength(50)]
        public string? Source { get; set; }

        public string? Notes { get; set; }

        public int? AssignedUserId { get; set; }
    }
}
