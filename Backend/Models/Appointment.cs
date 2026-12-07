using System.ComponentModel.DataAnnotations;

namespace Backend.Models
{
    public class Appointment
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Title is required")]
        public string Title { get; set; }

        [Required]
        public int PatientId { get; set; }
        public Patient? Patient { get; set; }

        [Required]
        public int ClinicId { get; set; }
        public Clinic? Clinic { get; set; }

        [Required]
        public int CategoryId { get; set; }
        public Category? Category { get; set; }

        [Required]
        public int DoctorId { get; set; }
        public Doctor? Doctor { get; set; }

        [Required]
        public DateTime StartTime { get; set; }

        [Range(30, 45, ErrorMessage = "Duration must be between 30 and 45 minutes")]
        public int DurationMinutes { get; set; }
    }
}
