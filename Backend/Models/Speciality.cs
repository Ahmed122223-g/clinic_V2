using System.ComponentModel.DataAnnotations;
namespace Backend.Models
{
    public class Speciality
    {
        public int Id { get; set; }
        [Required(ErrorMessage = "Speciality title is required")]
        public string Title { get; set; }

        public ICollection<Doctor>? Doctors { get; set; }
    }
}
