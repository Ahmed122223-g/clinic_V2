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
    public class DoctorsController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public DoctorsController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        //GET api/Doctors
        ///<summary>
        /// Retrieves all doctors.
        ///</summary>
        /// <response code="200">Returns the list of doctors</response>
        /// <response code="404">If the doctor resources are not found</response>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<IEnumerable<DoctorDto>>> GetDoctors()
        {
            if (_dataContext.Doctors == null)
            {
                return NotFound();
            }
            var doctors = await _dataContext.Doctors
            .Include(d => d.Speciality)
            .Include(d => d.Clinic)
            .Include(d => d.Appointments)
            .Select(d => new DoctorDto
            {
                Id = d.Id,
                FullName = d.FirstName + " " + d.LastName,
                Speciality = d.Speciality.Title,
                ClinicName = d.Clinic.ClinicName,
                ClinicId = d.ClinicId,
                Image = d.Image,
                DoctorAppointments = d.Appointments.Select(a => new AppointmentDto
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

            return doctors;
        }

        //GET api/Doctors/{id}
        ///<summary>
        /// Retrieves a specific doctor.
        ///</summary>
        /// <response code="200">Returns the specific doctor</response>
        /// <response code="404">If the doctor resource is not found</response>
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<DoctorDto>> GetDoctor(int id)
        {
            if (_dataContext.Doctors == null)
            {
                return NotFound();
            }
            var doctor = await _dataContext.Doctors
            .Include(d => d.Speciality)
            .Include(d => d.Clinic)
            .Include(d => d.Appointments)
            .Select(d => new DoctorDto
            {
                Id = d.Id,
                FullName = d.FirstName + " " + d.LastName,
                Speciality = d.Speciality.Title,
                ClinicName = d.Clinic.ClinicName,
                ClinicId = d.ClinicId,
                Image = d.Image,
                DoctorAppointments = d.Appointments.Select(a => new AppointmentDto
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
            .FirstOrDefaultAsync(d => d.Id == id);
            if (doctor is null)
            {
                return NotFound();
            }
            return doctor;
        }

        //POST api/Doctors
        ///<summary>
        /// Creates a new doctor.
        ///</summary>
        ///<remarks>
        /// Sample request:
        ///
        ///     {
        ///         "FirstName": "Miranda",
        ///         "LastName": "Bailey",
        ///         "SpecialityId": 4,
        ///         "ClinicId": 1
        ///     }
        /// Optional fields:
        /// - image: (string)
        ///</remarks>
        /// <response code="201">Returns the newly created doctor</response>
        /// <response code="400">Invalid input</response>
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<DoctorDto>> AddDoctor(DoctorCreateDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            var docExists = await _dataContext.Doctors.AnyAsync(d =>
            d.FirstName == dto.FirstName &&
            d.LastName == dto.LastName &&
            d.ClinicId == dto.ClinicId &&
            d.SpecialityId == dto.SpecialityId);

            if (docExists)
            {
                return BadRequest("This doctor already exists in the database");
            }
            var doctor = new Doctor
            {
                FirstName = dto.FirstName.Trim(),
                LastName = dto.LastName.Trim(),
                ClinicId = dto.ClinicId,
                SpecialityId = dto.SpecialityId,
                Image = dto.Image
            };

            _dataContext.Doctors.Add(doctor);
            await _dataContext.SaveChangesAsync();

            doctor = await _dataContext.Doctors
            .Include(d => d.Speciality)
            .Include(d => d.Clinic)
            .FirstOrDefaultAsync(d => d.Id == doctor.Id);

            return CreatedAtAction(nameof(GetDoctor), new { id = doctor.Id }, new DoctorDto
            {
                Id = doctor.Id,
                FullName = doctor.FirstName + " " + doctor.LastName,
                Speciality = doctor.Speciality?.Title ?? string.Empty,
                ClinicName = doctor.Clinic?.ClinicName ?? string.Empty,
                ClinicId = doctor.ClinicId,
                Image = doctor.Image,
                DoctorAppointments = new List<AppointmentDto>()
            });
        }

        //PUT api/Doctors/{id}
        ///<summary>
        /// Updates a specific doctor.
        ///</summary>
        /// <remarks>
        /// Sample request:
        ///
        ///     {
        ///         "id": 1,
        ///         "FirstName": "Miranda",
        ///         "LastName": "Bailey",
        ///         "SpecialityId": 2,
        ///         "ClinicId": 2   
        ///     }
        /// Optional fields:
        /// - image: (string)
        ///</remarks>
        /// <response code="204">Doctor updated successfully</response>
        /// <response code="400">Invalid request: mismatched id or invalid values</response>
        /// <response code="404">If the doctor resource is not found</response>
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateDoctor(int id, DoctorUpdateDto dto)
        {
            if (id != dto.Id)
            {
                return BadRequest("Mismatched doctor Id.");
            }

            var doctor = await _dataContext.Doctors.FindAsync(id);
            if (doctor == null)
            {
                return NotFound();
            }
            doctor.FirstName = dto.FirstName.Trim();
            doctor.LastName = dto.LastName.Trim();
            doctor.SpecialityId = dto.SpecialityId;
            doctor.ClinicId = dto.ClinicId;
            doctor.Image = dto.Image;

            _dataContext.Update(doctor);
            try
            {
                await _dataContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!DoctorExists(id))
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
        private bool DoctorExists(int id)
        {
            return (_dataContext.Doctors?.Any(doctor => doctor.Id == id)).GetValueOrDefault();
        }

        //DELETE api/Doctors/{id}
        ///<summary>
        /// Deletes a specific doctor.
        ///</summary>
        /// <response code="204">Doctor deleted successfully</response>
        /// <response code="404">If the doctor resource is not found</response>
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> DeleteDoctor(int id)
        {
            if (_dataContext.Doctors == null)
            {
                return NotFound();
            }

            var hasAppointments = await _dataContext.Appointments.AnyAsync(a => a.DoctorId == id);
            if (hasAppointments)
            {
                return BadRequest("Cannot delete a doctor with scheduled appointments");
            }

            var doctor = await _dataContext.Doctors.FindAsync(id);
            if (doctor is null)
            {
                return NotFound();
            }
            _dataContext.Doctors.Remove(doctor);
            await _dataContext.SaveChangesAsync();
            return NoContent();
        }


        //GET api/Doctors/search/{value}
        ///<summary>
        /// Searches for a doctor by First or Last Name.
        ///</summary>
        /// <response code="200">Returns matching doctors</response>
        /// <response code="400">If the search value is empty or null</response>
        /// <response code="404">If no doctors match</response>
        [HttpGet("search/{value}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<IEnumerable<SearchDto>>> GetDoctorByName(string value)
        {
            if (string.IsNullOrWhiteSpace(value))
            {
                return BadRequest("Search value cannot be empty or null");
            }

            if (_dataContext.Doctors == null)
            {
                return NotFound();
            }

            var searchString = value.Trim().ToLower();

            var doctorByName = await _dataContext.Doctors
            .Where(d =>
            (d.FirstName != null && d.FirstName.ToLower().Contains(searchString)) ||
            (d.LastName != null && d.LastName.ToLower().Contains(searchString)))
            .Include(d => d.Clinic)
            .Include(d => d.Speciality)
            .Select(d => new SearchDto
            {
                Id = d.Id,
                FullName = d.FirstName + " " + d.LastName,
                ClinicName = d.Clinic.ClinicName,
                Speciality = d.Speciality.Title,
                Image = d.Image
            })
            .ToListAsync();

            if (!doctorByName.Any()) { return NotFound("No doctors match the search criteria"); }

            return doctorByName;
        }
    }
}