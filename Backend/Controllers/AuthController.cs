using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.DTOs;
using Backend.Models;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Produces("application/json")]
    public class AuthController : ControllerBase
    {
        private readonly DataContext _context;

        public AuthController(DataContext context)
        {
            _context = context;
        }

        [HttpPost("doctor-login")]
        public async Task<IActionResult> DoctorLogin([FromBody] DoctorLoginDto dto)
        {

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var identifier = dto.UsernameOrEmail.Trim().ToLower();

            var doctor = await _context.Doctors
                .Include(d => d.Speciality)
                .Include(d => d.Clinic)
                .FirstOrDefaultAsync(d =>
                    d.Username.ToLower() == identifier ||
                    d.Email.ToLower() == identifier);

            if (doctor == null)
            {
                return Unauthorized(new { message = "Invalid username or email. Account not found." });
            }

            if (doctor.Password != dto.Password)
            {
                return Unauthorized(new { message = "Incorrect password. Please try again." });
            }

            return Ok(new
            {
                id = doctor.Id,
                fullName = $"{doctor.FirstName} {doctor.LastName}".Trim(),
                firstName = doctor.FirstName,
                lastName = doctor.LastName,
                username = doctor.Username,
                email = doctor.Email,
                speciality = doctor.Speciality?.Title ?? "",
                clinicName = doctor.Clinic?.ClinicName ?? "",
                clinicId = doctor.ClinicId,
                image = doctor.Image
            });
        }

        [HttpPost("doctor-register")]
        public async Task<IActionResult> DoctorRegister([FromBody] DoctorRegisterDto dto)
        {

            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var cleanUsername = dto.Username.Trim();
            var cleanEmail = dto.Email.Trim().ToLower();

            var usernameExists = await _context.Doctors.AnyAsync(d => d.Username.ToLower() == cleanUsername.ToLower());
            if (usernameExists)
            {
                return BadRequest(new { message = "Username is already taken. Please choose another one." });
            }

            var emailExists = await _context.Doctors.AnyAsync(d => d.Email.ToLower() == cleanEmail);
            if (emailExists)
            {
                return BadRequest(new { message = "Email is already registered. Please sign in instead." });
            }

            var speciality = await _context.Specialities.FindAsync(dto.SpecialityId);
            if (speciality == null)
            {
                return BadRequest(new { message = "Selected speciality was not found." });
            }

            var clinic = await _context.Clinics.FindAsync(dto.ClinicId);
            if (clinic == null)
            {
                return BadRequest(new { message = "Selected clinic was not found." });
            }

            var doctor = new Doctor
            {
                FirstName = dto.FirstName.Trim(),
                LastName = dto.LastName.Trim(),
                Username = cleanUsername,
                Email = cleanEmail,
                Password = dto.Password,
                SpecialityId = dto.SpecialityId,
                ClinicId = dto.ClinicId,
                Image = string.IsNullOrWhiteSpace(dto.Image)
                    ? "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop"
                    : dto.Image.Trim()
            };

            _context.Doctors.Add(doctor);
            await _context.SaveChangesAsync();

            return CreatedAtAction(nameof(DoctorLogin), new { id = doctor.Id }, new
            {
                id = doctor.Id,
                fullName = $"{doctor.FirstName} {doctor.LastName}".Trim(),
                firstName = doctor.FirstName,
                lastName = doctor.LastName,
                username = doctor.Username,
                email = doctor.Email,
                speciality = speciality.Title,
                clinicName = clinic.ClinicName,
                clinicId = doctor.ClinicId,
                image = doctor.Image,
                message = "Account created successfully."
            });
        }
    }
}
