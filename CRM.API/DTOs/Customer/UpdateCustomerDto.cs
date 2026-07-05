using System.ComponentModel.DataAnnotations;

namespace CRM.API.DTOs.Customer
{
    public class UpdateCustomerDto
    {
        [Required, MaxLength(100)]
        public string FullName { get; set; } = string.Empty;

        [Required, EmailAddress, MaxLength(150)]
        public string Email { get; set; } = string.Empty;

        [MaxLength(20)]
        public string? Phone { get; set; }

        [MaxLength(100)]
        public string? CompanyName { get; set; }

        [MaxLength(250)]
        public string? Address { get; set; }

        [Required, MaxLength(30)]
        public string Status { get; set; } = "Active";
    }
}
