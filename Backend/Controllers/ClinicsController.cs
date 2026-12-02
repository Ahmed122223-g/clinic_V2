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
    public class ClinicsController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public ClinicsController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        //GET api/Clinics
        ///<summary>
        /// Retrieves all clinics.
        ///</summary>
        /// <response code="200">Returns the list of clinics</response>
        /// <response code="404">If the clinic resources are not found</response>
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<IEnumerable<Clinic>>> GetClinics()
        {
            if (_dataContext.Clinics == null)
            {
                return NotFound();
            }

            return await _dataContext.Clinics.ToListAsync();
        }

        //GET api/Clinics/{id}
        ///<summary>
        /// Retrieves a specific clinic.
        ///</summary>
        /// <response code="200">Returns the specific clinic</response>
        /// <response code="404">If the clinic resource is not found</response>
        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<Clinic>> GetClinic(int id)
        {
            if (_dataContext.Clinics == null)
            {
                return NotFound();
            }
            var clinic = await _dataContext.Clinics.FindAsync(id);

            if (clinic is null)
            {
                return NotFound($"Clinic with ID {id} not found");
            }
            return clinic;
        }

        //POST api/Clinics
        ///<summary>
        /// Creates a new clinic.
        ///</summary>
        ///<remarks>
        /// Sample request:
        ///
        ///     {
        ///         "ClinicName": "Family Clinic"
        ///     }
        ///</remarks>
        /// <response code="201">Returns the newly created clinic</response>
        /// <response code="400">Invalid input</response>
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<Clinic>> AddClinic(Clinic clinic)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }
            var clinicExists = await _dataContext.Clinics.AnyAsync(c =>
            c.ClinicName == clinic.ClinicName);

            if (clinicExists)
            {
                return BadRequest("This clinic already exists in the database");
            }
            clinic.ClinicName = clinic.ClinicName.Trim();
            _dataContext.Clinics.Add(clinic);
            await _dataContext.SaveChangesAsync();
            return CreatedAtAction(nameof(GetClinic), new { id = clinic.Id }, clinic);
        }

        //PUT api/Clinics/{id}
        ///<summary>
        /// Updates a specific clinic.
        ///</summary>
        /// <remarks>
        /// Sample request:
        ///
        ///     {
        ///         "id": 1,
        ///         "ClinicName": "Updated Family Clinic"
        ///     }
        ///</remarks>
        /// <response code="204">Clinic updated successfully</response>
        /// <response code="400">Invalid request: mismatched id or invalid values</response>
        /// <response code="404">If the clinic resource is not found</response>
        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateClinic(int id, Clinic clinic)
        {
            if (id != clinic.Id)
            {
                return BadRequest("Mismatched clinic Id.");
            }
            var clinicExists = await _dataContext.Clinics.AnyAsync(c => c.ClinicName == clinic.ClinicName && c.Id != id);
            if (clinicExists)
                return BadRequest("This clinic already exists.");

            clinic.ClinicName = clinic.ClinicName.Trim();

            _dataContext.Update(clinic);
            try
            {
                await _dataContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!ClinicExists(id))
                {
                    return NotFound($"Clinic with ID {id} not found");
                }
                else { throw; }
            }

            return NoContent();
        }
        private bool ClinicExists(int id)
        {
            return (_dataContext.Clinics?.Any(clinic => clinic.Id == id)).GetValueOrDefault();
        }

        //DELETE api/Clinics/{id}
        ///<summary>
        /// Deletes a specific clinic.
        ///</summary>
        ///<response code="204">Clinic deleted successfully</response>
        ///<response code="404">If the clinic resource is not found</response>
        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> DeleteClinic(int id)
        {
            if (_dataContext.Clinics == null)
            {
                return NotFound();
            }
            if (await _dataContext.Appointments.AnyAsync(a => a.ClinicId == id))
            {
                return BadRequest("Cannot delete a clinic with scheduled appointments.");
            }

            var clinic = await _dataContext.Clinics.FindAsync(id);
            if (clinic is null)
            {
                return NotFound($"Clinic with ID {id} not found");
            }
            _dataContext.Clinics.Remove(clinic);
            await _dataContext.SaveChangesAsync();
            return NoContent();
        }
    }
}