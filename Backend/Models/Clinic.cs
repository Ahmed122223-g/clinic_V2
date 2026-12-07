using System.ComponentModel.DataAnnotations;

namespace Backend.Models
{
    public class Clinic
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Clinic name is required")]
        public string ClinicName { get; set; }
        public ICollection<Doctor>? Doctors { get; set; }
        public ICollection<Appointment>? Appointments { get; set; }
    }
}
