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
    public class PatientsController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public PatientsController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        //GET api/Patients
        ///<summary>
        /// Retrieves all patients.
        ///</summary>
        /// <response code="200">Returns the list of patients</response>
        /// <response code="404">If the patient resources are not found</response>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<IEnumerable<PatientDto>>> GetPatients()
        {
            if (_dataContext.Patients == null)
            {
                return NotFound();
            }
            var patients = await _dataContext.Patients
            .Include(p => p.Appointments)
            .Select(p => new PatientDto
            {
                Id = p.Id,
                FirstName = p.FirstName,
                LastName = p.LastName,
                Email = p.Email,
                DateOfBirth = p.DateOfBirth,
                Gender = p.Gender,
                PatientAppointments = p.Appointments.Select(a => new AppointmentDto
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
                }).ToList()
            })
            .ToListAsync();

            return patients;
        }

        //GET api/Patients/{id}
        ///<summary>
        /// Retrieves a specific patient.
        ///</summary>
        /// <response code="200">Returns the specific patient</response>
        /// <response code="404">If the patient resource is not found</response>
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<PatientDto>> GetPatient(int id)
        {
            if (_dataContext.Patients == null)
            {
                return NotFound();
            }
            var patient = await _dataContext.Patients
            .Include(p => p.Appointments)
            .Select(p => new PatientDto
            {
                Id = p.Id,
                FirstName = p.FirstName,
                LastName = p.LastName,
                Email = p.Email,
                DateOfBirth = p.DateOfBirth,
                Gender = p.Gender,
                PatientAppointments = p.Appointments.Select(a => new AppointmentDto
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
                }).ToList()
            })
            .FirstOrDefaultAsync(p => p.Id == id);
            if (patient is null)
            {
                return NotFound();
            }
            return patient;
        }

        //POST api/Patients
        ///<summary>
        /// Creates a new patient.
        ///</summary>
        ///<remarks>
        /// Sample request:
        ///
        ///     {
        ///         "FirstName": "John",
        ///         "LastName": "Smith",
        ///         "Email": "john@example.com",
        ///         "DateOfBirth": "1994-10-12"
        ///     }
        /// 
        /// Optional fields:
        /// - email (string)
        /// - gender (string)
        ///</remarks>
        /// <response code="201">Returns the newly created patient</response>
        /// <response code="400">Invalid input</response>
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<PatientDto>> AddPatient(PatientCreateDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if (string.IsNullOrWhiteSpace(dto.Email))
            {
                dto.Email = null;
            }
            else
            {
                dto.Email = dto.Email.Trim();
            }

            var emailExists = await _dataContext.Patients.AnyAsync(p => p.Email == dto.Email && p.Email != null);
            if (emailExists)
            {
                return BadRequest("Email already exists in the database");
            }

            var patientExists = await _dataContext.Patients.AnyAsync(p =>
            p.FirstName == dto.FirstName &&
            p.LastName == dto.LastName &&
            p.Email == dto.Email &&
            p.DateOfBirth == dto.DateOfBirth);

            if (patientExists)
            {
                return BadRequest("This patient already exists in the database");
            }

            var patient = new Patient
            {
                FirstName = dto.FirstName.Trim(),
                LastName = dto.LastName.Trim(),
                Email = dto.Email,
                DateOfBirth = dto.DateOfBirth,
                Gender = dto.Gender
            };

            _dataContext.Patients.Add(patient);
            await _dataContext.SaveChangesAsync();

            var patientRes = new PatientDto
            {
                Id = patient.Id,
                FirstName = patient.FirstName,
                LastName = patient.LastName,
                Email = patient.Email,
                DateOfBirth = patient.DateOfBirth,
                Gender = dto.Gender,
                Religion = dto.Religion,
                PatientAppointments = new List<AppointmentDto>()
            };

            return CreatedAtAction(nameof(GetPatient), new { id = patient.Id }, patientRes);
        }

        //PUT api/Patients/{id}
        ///<summary>
        /// Updates a specific patient.
        ///</summary>
        /// <remarks>
        /// Sample request:
        ///
        ///     {
        ///         "id": 1,
        ///         "FirstName": "John",
        ///         "LastName": "Smith",
        ///         "Email": "john@example.com",
        ///         "DateOfBirth": "1994-10-12"
        ///     }
        /// 
        /// Optional fields:
        /// - email (string)
        /// - gender (string)
        ///</remarks>
        /// <response code="204">Patient updated successfully</response>
        /// <response code="400">Invalid request: mismatched id or invalid values</response>
        /// <response code="404">If the patient resource is not found</response>
        //PUT api/Patients/{id}
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdatePatient(int id, PatientUpdateDto dto)
        {
            if (id != dto.Id)
            {
                return BadRequest();
            }

            var patient = await _dataContext.Patients.FindAsync(id);
            if (patient == null)
            {
                return NotFound();
            }

            if (string.IsNullOrWhiteSpace(dto.Email))
            {
                dto.Email = null;
            }
            else
            {
                dto.Email = dto.Email.Trim();
            }

            var emailExists = dto.Email != null && await _dataContext.Patients.AnyAsync(p => p.Email == dto.Email && p.Id != id);
            if (emailExists)
            {
                return BadRequest("Email already exists in the database");
            }

            patient.FirstName = dto.FirstName.Trim();
            patient.LastName = dto.LastName.Trim();
            patient.Email = dto.Email;
            patient.DateOfBirth = dto.DateOfBirth;
            patient.Gender = dto.Gender;

            _dataContext.Update(patient);

            try
            {
                await _dataContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!PatientExists(id))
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
        private bool PatientExists(int id)
        {
            return (_dataContext.Patients?.Any(patient => patient.Id == id)).GetValueOrDefault();
        }

        //DELETE api/Patients/{id}
        ///<summary>
        /// Deletes a specific patient.
        ///</summary>
        /// <response code="204">Patient deleted successfully</response>
        /// <response code="404">If the patient resource is not found</response>
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> DeletePatient(int id)
        {
            if (_dataContext.Patients == null)
            {
                return NotFound();
            }

            if (await _dataContext.Appointments.AnyAsync(a => a.PatientId == id))
            {
                return BadRequest("Cannot delete a patient with scheduled appointments");
            }
            var patient = await _dataContext.Patients.FindAsync(id);
            if (patient is null)
            {
                return NotFound();
            }
            _dataContext.Patients.Remove(patient);
            await _dataContext.SaveChangesAsync();
            return NoContent();
        }
    }
}
