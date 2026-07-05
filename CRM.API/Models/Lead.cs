using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace CRM.API.Models
{
    public class Lead
    {
        [Key]
        public int Id { get; set; }

        [Required, MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required, MaxLength(150)]
        public string Email { get; set; } = string.Empty;

        [MaxLength(20)]
        public string? Phone { get; set; }

        [MaxLength(100)]
        public string? CompanyName { get; set; }

        [Required, MaxLength(30)]
        public string Status { get; set; } = "New"; // New, Contacted, Qualified, Lost, Converted

        [MaxLength(50)]
        public string? Source { get; set; } // Website, Referral, Cold Call, etc.

        public string? Notes { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
        public DateTime? UpdatedAt { get; set; }

        // Foreign Key - Assigned Sales Rep
        public int? AssignedUserId { get; set; }

        [ForeignKey("AssignedUserId")]
        public User? AssignedUser { get; set; }

        // Navigation - a converted lead may have a customer
        public Customer? Customer { get; set; }
    }
}
