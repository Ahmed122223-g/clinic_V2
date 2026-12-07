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
    public class SpecialitiesController : ControllerBase
    {
        private readonly DataContext _dataContext;

        public SpecialitiesController(DataContext dataContext)
        {
            _dataContext = dataContext;
        }

        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<IEnumerable<Speciality>>> GetSpecialities()
        {
            if (_dataContext.Specialities == null)
            {
                return NotFound();
            }

            return await _dataContext.Specialities.ToListAsync();
        }

        [HttpGet("{id:int}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<ActionResult<Speciality>> GetSpeciality(int id)
        {
            if (_dataContext.Specialities == null)
            {
                return NotFound();
            }
            var speciality = await _dataContext.Specialities.FindAsync(id);
            if (speciality is null)
            {
                return NotFound();
            }
            return speciality;
        }

        [HttpPost]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<ActionResult<Speciality>> AddSpeciality(Speciality speciality)
        {
            var specExists = await _dataContext.Specialities.AnyAsync(s =>
            s.Title == speciality.Title);

            if (specExists)
            {
                return BadRequest("This speciality already exists in the database");
            }

            speciality.Title = speciality.Title.Trim();

            _dataContext.Specialities.Add(speciality);
            await _dataContext.SaveChangesAsync();
            return CreatedAtAction(nameof(GetSpeciality), new { id = speciality.Id }, speciality);
        }

        [HttpPut("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> UpdateSpeciality(int id, Speciality speciality)
        {
            if (id != speciality.Id)
            {
                return BadRequest();
            }

            var specExists = await _dataContext.Specialities.AnyAsync(s => s.Title == speciality.Title && s.Id != id);
            if (specExists)
                return BadRequest("This speciality already exists.");

            speciality.Title = speciality.Title.Trim();

            _dataContext.Update(speciality);
            try
            {
                await _dataContext.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!SpecialityExists(id))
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
        private bool SpecialityExists(int id)
        {
            return (_dataContext.Specialities?.Any(speciality => speciality.Id == id)).GetValueOrDefault();
        }

        [HttpDelete("{id:int}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public async Task<IActionResult> DeleteSpeciality(int id)
        {
            if (_dataContext.Specialities == null)
            {
                return NotFound();
            }
            var inUse = await _dataContext.Doctors.AnyAsync(d => d.SpecialityId == id);
            if (inUse)
            {
                return BadRequest("Cannot delete speciality assigned to doctors");
            }
            var speciality = await _dataContext.Specialities.FindAsync(id);
            if (speciality is null)
            {
                return NotFound();
            }
            _dataContext.Specialities.Remove(speciality);
            await _dataContext.SaveChangesAsync();
            return NoContent();
        }
    }
}
