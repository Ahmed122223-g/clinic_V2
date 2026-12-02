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

        // الحقن بالاعتمادية (Dependency Injection) لسياق قاعدة البيانات
        public AuthController(DataContext context)
        {
            _context = context;
        }

        // ============================================================
        // 1. تسجيل دخول الطبيب (Doctor Login)
        // POST: api/Auth/doctor-login
        // ============================================================
        [HttpPost("doctor-login")]
        public async Task<IActionResult> DoctorLogin([FromBody] DoctorLoginDto dto)
        {
            // التحقق من صحة المدخلات
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var identifier = dto.UsernameOrEmail.Trim().ToLower();

            // البحث عن الطبيب إما بواسطة اسم المستخدم أو البريد الإلكتروني
            var doctor = await _context.Doctors
                .Include(d => d.Speciality)
                .Include(d => d.Clinic)
                .FirstOrDefaultAsync(d =>
                    d.Username.ToLower() == identifier ||
                    d.Email.ToLower() == identifier);

            // إذا لم يتم العثور على الحساب
            if (doctor == null)
            {
                return Unauthorized(new { message = "Invalid username or email. Account not found." });
            }

            // التحقق من صحة كلمة المرور
            if (doctor.Password != dto.Password)
            {
                return Unauthorized(new { message = "Incorrect password. Please try again." });
            }

            // إعادة بيانات جلسة الطبيب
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

        // ============================================================
        // 2. إنشاء حساب جديد للطبيب (Doctor Register)
        // POST: api/Auth/doctor-register
        // ============================================================
        [HttpPost("doctor-register")]
        public async Task<IActionResult> DoctorRegister([FromBody] DoctorRegisterDto dto)
        {
            // التحقق من صحة البيانات المرسلة
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var cleanUsername = dto.Username.Trim();
            var cleanEmail = dto.Email.Trim().ToLower();

            // 1. التأكد أن اسم المستخدم غير مأخوذ مسبقاً
            var usernameExists = await _context.Doctors.AnyAsync(d => d.Username.ToLower() == cleanUsername.ToLower());
            if (usernameExists)
            {
                return BadRequest(new { message = "Username is already taken. Please choose another one." });
            }

            // 2. التأكد أن البريد الإلكتروني غير مسجل مسبقاً
            var emailExists = await _context.Doctors.AnyAsync(d => d.Email.ToLower() == cleanEmail);
            if (emailExists)
            {
                return BadRequest(new { message = "Email is already registered. Please sign in instead." });
            }

            // 3. التحقق من وجود التخصص الطبي والعيادة المحددة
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

            // 4. إنشاء كائن الطبيب الجديد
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

            // 5. حفظ في قاعدة البيانات
            _context.Doctors.Add(doctor);
            await _context.SaveChangesAsync();

            // 6. إعادة كائن الطبيب المسجل بنجاح برمز 201 Created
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
