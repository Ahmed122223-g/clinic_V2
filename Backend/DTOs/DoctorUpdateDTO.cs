using System.ComponentModel.DataAnnotations;
public class DoctorUpdateDto
{
    public int Id { get; set; }
    [Required(ErrorMessage = "First name is required")]
    public string FirstName { get; set; }
    [Required(ErrorMessage = "Last name is required")]
    public string LastName { get; set; }
    [Required(ErrorMessage = "Speciality is required")]
    public int SpecialityId { get; set; }
    [Required(ErrorMessage = "Clinic is required")]
    public int ClinicId { get; set; }
    public string? Image { get; set; }
}
