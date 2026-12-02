using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Backend.Data;
using Backend.Models;
using Backend.DTOs;

namespace Backend.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Produces("application/json")]
    public class ContactMessagesController : ControllerBase
    {
        private readonly DataContext _context;

        public ContactMessagesController(DataContext context)
        {
            _context = context;
        }

        // POST: api/ContactMessages
        [HttpPost]
        public async Task<ActionResult<ContactMessageDto>> SendMessage([FromBody] ContactMessageCreateDto dto)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            var doctor = await _context.Doctors.FindAsync(dto.DoctorId);
            if (doctor == null)
            {
                return BadRequest($"The doctor with id {dto.DoctorId} does not exist.");
            }

            var message = new ContactMessage
            {
                FirstName = dto.FirstName.Trim(),
                LastName = dto.LastName.Trim(),
                Email = dto.Email.Trim().ToLower(),
                Message = dto.Message.Trim(),
                DoctorId = dto.DoctorId,
                CreatedAt = DateTime.UtcNow
            };

            _context.ContactMessages.Add(message);
            await _context.SaveChangesAsync();

            var resultDto = new ContactMessageDto
            {
                Id = message.Id,
                FirstName = message.FirstName,
                LastName = message.LastName,
                Email = message.Email,
                Message = message.Message,
                DoctorId = message.DoctorId,
                DoctorName = $"{doctor.FirstName} {doctor.LastName}".Trim(),
                CreatedAt = message.CreatedAt
            };

            return CreatedAtAction(nameof(GetMessage), new { id = message.Id }, resultDto);
        }

        // GET: api/ContactMessages/{id}
        [HttpGet("{id:int}")]
        public async Task<ActionResult<ContactMessageDto>> GetMessage(int id)
        {
            var message = await _context.ContactMessages
                .Include(m => m.Doctor)
                .FirstOrDefaultAsync(m => m.Id == id);

            if (message == null)
            {
                return NotFound("Message not found");
            }

            return new ContactMessageDto
            {
                Id = message.Id,
                FirstName = message.FirstName,
                LastName = message.LastName,
                Email = message.Email,
                Message = message.Message,
                DoctorId = message.DoctorId,
                DoctorName = message.Doctor != null ? $"{message.Doctor.FirstName} {message.Doctor.LastName}".Trim() : "",
                CreatedAt = message.CreatedAt
            };
        }

        // GET: api/ContactMessages/doctor/{doctorId}
        [HttpGet("doctor/{doctorId:int}")]
        public async Task<ActionResult<IEnumerable<ContactMessageDto>>> GetDoctorMessages(int doctorId)
        {
            var messages = await _context.ContactMessages
                .Where(m => m.DoctorId == doctorId)
                .Include(m => m.Doctor)
                .OrderByDescending(m => m.CreatedAt)
                .Select(m => new ContactMessageDto
                {
                    Id = m.Id,
                    FirstName = m.FirstName,
                    LastName = m.LastName,
                    Email = m.Email,
                    Message = m.Message,
                    DoctorId = m.DoctorId,
                    DoctorName = m.Doctor != null ? $"{m.Doctor.FirstName} {m.Doctor.LastName}".Trim() : "",
                    CreatedAt = m.CreatedAt
                })
                .ToListAsync();

            return Ok(messages);
        }

        // DELETE: api/ContactMessages/{id}
        [HttpDelete("{id:int}")]
        public async Task<IActionResult> DeleteMessage(int id)
        {
            var message = await _context.ContactMessages.FindAsync(id);
            if (message == null)
            {
                return NotFound();
            }

            _context.ContactMessages.Remove(message);
            await _context.SaveChangesAsync();

            return NoContent();
        }
    }
}

