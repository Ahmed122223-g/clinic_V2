using Backend.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Data;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Produces("application/json")]
    public class AppointmentsController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public AppointmentsController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        //GET api/Appointments
        /// <summary>
        /// Retrieves all appointments.
        /// </summary>
        /// <response code="200">Returns the list of appointments</response>
        /// <response code="404">If the appointment resources are not found</response>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<IEnumerable<AppointmentDto>>> GetAppointments()
        {
            if (_dataContext.Appointments == null)
            {
                return NotFound();
            }
            var appointments = await _dataContext.Appointments
            .Include(a => a.Patient)
            .Include(a => a.Doctor)
            .Include(a => a.Clinic)
            .Include(a => a.Category)
            .Select(a => new AppointmentDto
            {
                Id = a.Id,
                Title = a.Title,
                PatientName = a.Patient.FirstName + " " + a.Patient.LastName,
                PatientId = a.PatientId,
                ClinicName = a.Clinic.ClinicName,
                ClinicId = a.ClinicId,
                CategoryName = a.Category.CategoryName,
                CategoryId = a.CategoryId,
                DoctorName = a.Doctor.FirstName + " " + a.Doctor.LastName,
                DoctorId = a.DoctorId,
                StartTime = a.StartTime,
                DurationMinutes = a.DurationMinutes
            }).ToListAsync();

            return appointments;
        }

        //GET api/Appointments/{id}
        ///<summary>
        /// Retrieves a specific appointment.
        ///</summary>
        /// <response code="200">Returns the specific appointment</response>
        /// <response code="404">If the appointment resource is not found</response>
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<AppointmentDto>> GetAppointment(int id)
        {
            if (_dataContext.Appointments == null)
            {
                return NotFound();
            }
            var appointment = await _dataContext.Appointments
            .Include(a => a.Patient)
            .Include(a => a.Doctor)
            .Include(a => a.Clinic)
            .Include(a => a.Category)
            .Select(a => new AppointmentDto
            {
                Id = a.Id,
                Title = a.Title,
                PatientName = a.Patient.FirstName + " " + a.Patient.LastName,
                PatientId = a.PatientId,
                ClinicName = a.Clinic.ClinicName,
                ClinicId = a.ClinicId,
                CategoryName = a.Category.CategoryName,
                CategoryId = a.CategoryId,
                DoctorName = a.Doctor.FirstName + " " + a.Doctor.LastName,
                DoctorId = a.DoctorId,
                StartTime = a.StartTime,
                DurationMinutes = a.DurationMinutes
            })
            .FirstOrDefaultAsync(a => a.Id == id);
            if (appointment is null)
            {
                return NotFound();
            }
            return appointment;
        }

        //GET api/Appointments/doctor/{doctorId}
        ///<summary>
        /// Retrieves all appointments for a specific doctor.
        ///</summary>
        [HttpGet("doctor/{doctorId:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        public async Task<ActionResult<IEnumerable<AppointmentDto>>> GetDoctorAppointments(int doctorId)
        {
            if (_dataContext.Appointments == null)
            {
                return NotFound();
            }

            var appointments = await _dataContext.Appointments
                .Where(a => a.DoctorId == doctorId)
                .Include(a => a.Doctor)
                .Include(a => a.Patient)
                .Include(a => a.Clinic)
                .Include(a => a.Category)
                .OrderBy(a => a.StartTime)
                .Select(a => new AppointmentDto
                {
                    Id = a.Id,
                    Title = a.Title,
                    PatientName = a.Patient.FirstName + " " + a.Patient.LastName,
                    PatientId = a.PatientId,
                    PatientEmail = a.Patient.Email,
                    ClinicName = a.Clinic.ClinicName,
                    ClinicId = a.ClinicId,
                    CategoryName = a.Category.CategoryName,
                    CategoryId = a.CategoryId,
                    DoctorName = a.Doctor.FirstName + " " + a.Doctor.LastName,
                    DoctorId = a.DoctorId,
                    StartTime = a.StartTime,
                    DurationMinutes = a.DurationMinutes
                })
                .ToListAsync();

            return Ok(appointments);
        }

        //POST api/Appointments
        ///<summary>
        /// Creates a new appointment.
        ///</summary>
        ///<remarks>
        /// Sample request:
        ///
        ///     {
        ///         "Title": "Doctor's appointment",
        ///         "PatientId": 1,
        ///         "ClinicId": 1,
        ///         "CategoryId": 1,
        ///         "DoctorId": 1,
        ///         "StartTime": "2026-09-12T11:30:00.000Z",
        ///         "DurationMinutes": 30
        ///     }
        ///</remarks>
        /// <response code="201">Returns the newly created appointment</response>
        /// <response code="400">Invalid request: invalid model state, past date, overlaps, or missing foreign key</response>
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<AppointmentDto>> AddAppointment(AppointmentCreateDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            if (dto.StartTime < DateTime.UtcNow.AddMinutes(-5))
            {
                return BadRequest("You cannot book an appointment in the past");
            }

            var endTime = dto.StartTime.AddMinutes(dto.DurationMinutes);

            bool appointmentNow = await _dataContext.Appointments.AnyAsync(a =>
            a.PatientId == dto.PatientId &&
            a.ClinicId == dto.ClinicId &&
            (
                (a.StartTime >= dto.StartTime && a.StartTime < endTime) ||
                (a.StartTime.AddMinutes(a.DurationMinutes) > dto.StartTime && a.StartTime.AddMinutes(a.DurationMinutes) < endTime) ||
                (a.StartTime < dto.StartTime && a.StartTime.AddMinutes(a.DurationMinutes) >= endTime)
            )
            );

            if (appointmentNow)
            {
                return BadRequest("A patient cannot have 2 appointments at the same time in this clinic.");
            }

            bool timeBooked = await _dataContext.Appointments.AnyAsync(a =>
            a.DoctorId == dto.DoctorId &&
            a.StartTime < endTime && a.StartTime.AddMinutes(a.DurationMinutes) > dto.StartTime);

            if (timeBooked)
            {
                return BadRequest("This time is already booked by another patient.");
            }

            var catExists = await _dataContext.Categories.AnyAsync(c => c.Id == dto.CategoryId);
            if (!catExists)
            {
                return BadRequest($"The category with id {dto.CategoryId} does not exists in the database.");
            }

            var clinicExists = await _dataContext.Clinics.AnyAsync(c => c.Id == dto.ClinicId);
            if (!clinicExists)
            {
                return BadRequest($"The clinic with id {dto.ClinicId} does not exists in the database.");
            }

            var patientExists = await _dataContext.Patients.AnyAsync(c => c.Id == dto.PatientId);
            if (!patientExists)
            {
                return BadRequest($"The patient with id {dto.PatientId} does not exists in the database.");
            }
            var doctorExists = await _dataContext.Doctors.AnyAsync(d => d.Id == dto.DoctorId);
            if (!doctorExists)
            {
                return BadRequest($"The doctor with id {dto.DoctorId} does not exists in the database.");
            }

            var appointment = new Appointment
            {
                Title = dto.Title,
                PatientId = dto.PatientId,
                ClinicId = dto.ClinicId,
                CategoryId = dto.CategoryId,
                DoctorId = dto.DoctorId,
                StartTime = dto.StartTime,
                DurationMinutes = dto.DurationMinutes
            };

            _dataContext.Appointments.Add(appointment);
            await _dataContext.SaveChangesAsync();

            var patient = await _dataContext.Patients.FindAsync(appointment.PatientId);
            var clinic = await _dataContext.Clinics.FindAsync(appointment.ClinicId);
            var category = await _dataContext.Categories.FindAsync(appointment.CategoryId);
            var doctor = await _dataContext.Doctors.FindAsync(appointment.DoctorId);

            var appointmentRes = new AppointmentDto
            {
                Id = appointment.Id,
                Title = appointment.Title,
                PatientId = appointment.PatientId,
                ClinicId = appointment.ClinicId,
                CategoryId = appointment.CategoryId,
                DoctorId = appointment.DoctorId,
                StartTime = appointment.StartTime,
                DurationMinutes = appointment.DurationMinutes,
                PatientName = $"{patient.FirstName} {patient.LastName}",
                ClinicName = clinic.ClinicName,
                CategoryName = category.CategoryName,
                DoctorName = $"{doctor.FirstName} {doctor.LastName}"

            };
            return CreatedAtAction(nameof(GetAppointment), new { id = appointment.Id }, appointmentRes);
        }

        //PUT api/Appointments/{id}
        ///<summary>
        /// Updates a specific appointment.
        ///</summary>
        /// <remarks>
        /// Sample request:
        ///
        ///     {
        ///         "id": 1,
        ///         "Title": "Doctor's appointment",
        ///         "PatientId": 1,
        ///         "ClinicId": 1,
        ///         "CategoryId": 1,
        ///         "DoctorId": 1,
        ///         "StartTime": "2026-09-12T11:30:00.000Z",
        ///         "DurationMinutes": 30
        ///     }
        ///</remarks>
        /// <response code="204">Appointment updated successfully</response>
        /// <response code="400">Invalid request: mismatched id or invalid values</response>
        /// <response code="404">If the appointment resource is not found</response>
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateAppointment(int id, AppointmentUpdateDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            if (id != dto.Id)
            {
                return BadRequest("Mismatched appointment Id.");
            }

            var appointment = await _dataContext.Appointments.FindAsync(id);
            if (appointment == null)
            {
                return NotFound();
            }

            if (dto.StartTime < DateTime.UtcNow.AddMinutes(-5))
            {
                return BadRequest("You cannot book an appointment in the past");
            }

            var endTime = dto.StartTime.AddMinutes(dto.DurationMinutes);

            bool appointmentNow = await _dataContext.Appointments.AnyAsync(a =>
            a.Id != id &&
            a.DoctorId == dto.DoctorId &&
            a.StartTime < endTime &&
            a.StartTime.AddMinutes(a.DurationMinutes) > dto.StartTime);

            if (appointmentNow)
            {
                return BadRequest("The doctor is already booked at this time.");
            }

            appointment.Title = dto.Title;
            appointment.PatientId = dto.PatientId;
            appointment.ClinicId = dto.ClinicId;
            appointment.CategoryId = dto.CategoryId;
            appointment.DoctorId = dto.DoctorId;
            appointment.StartTime = dto.StartTime;
            appointment.DurationMinutes = dto.DurationMinutes;

            _dataContext.Update(appointment);

            try
            {
                await _dataContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!AppointmentExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }
        private bool AppointmentExists(int id)
        {
            return (_dataContext.Appointments?.Any(appointment => appointment.Id == id)).GetValueOrDefault();
        }

        //DELETE api/Appointments/{id}
        ///<summary>
        /// Deletes a specific appointment.
        ///</summary>
        /// <response code="204">Appointment deleted successfully</response>
        /// <response code="404">If the appointment resource is not found</response>
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> DeleteAppointment(int id)
        {
            if (_dataContext.Appointments == null)
            {
                return NotFound();
            }
            var appointment = await _dataContext.Appointments.FindAsync(id);
            if (appointment is null)
            {
                return NotFound();
            }
            _dataContext.Appointments.Remove(appointment);
            await _dataContext.SaveChangesAsync();
            return NoContent();
        }
    }
}