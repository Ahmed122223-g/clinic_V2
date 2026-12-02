using System.ComponentModel.DataAnnotations;
namespace Backend.Models
{
    public class Patient
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "First Name is required")]
        public string FirstName { get; set; }
        [Required(ErrorMessage = "Last Name is required")]
        public string LastName { get; set; }
        public string? Email { get; set; }
        [Required(ErrorMessage = "Date of Birth is required")]
        public DateTime DateOfBirth { get; set; }
        public string? Gender { get; set; }
        /* public Gender? Gender { get; set; } */
        public ICollection<Appointment>? Appointments { get; set; }
    }
}