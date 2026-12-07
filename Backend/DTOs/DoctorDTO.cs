public class DoctorDto
{
    public int Id { get; set; }
    public string FullName { get; set; }
    public string Speciality { get; set; }
    public string ClinicName { get; set; }
    public int ClinicId { get; set; }
    public string? Image { get; set; }
    public List<AppointmentDto> DoctorAppointments { get; set; }
}
