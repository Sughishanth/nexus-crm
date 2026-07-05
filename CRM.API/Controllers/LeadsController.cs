using CRM.API.DTOs.Lead;
using CRM.API.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CRM.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class LeadsController : ControllerBase
    {
        private readonly ILeadRepository _leadRepository;

        public LeadsController(ILeadRepository leadRepository)
        {
            _leadRepository = leadRepository;
        }

        // GET: api/leads?status=New&assignedUserId=1
        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] string? status, [FromQuery] int? assignedUserId)
        {
            var leads = await _leadRepository.GetAllAsync(status, assignedUserId);
            return Ok(leads);
        }

        // GET: api/leads/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var lead = await _leadRepository.GetByIdAsync(id);
            if (lead == null) return NotFound(new { message = $"Lead with id {id} not found." });
            return Ok(lead);
        }

        // POST: api/leads
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateLeadDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var lead = await _leadRepository.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = lead.Id }, lead);
        }

        // PUT: api/leads/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateLeadDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var updated = await _leadRepository.UpdateAsync(id, dto);
            if (updated == null) return NotFound(new { message = $"Lead with id {id} not found." });

            return Ok(updated);
        }

        // DELETE: api/leads/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _leadRepository.DeleteAsync(id);
            if (!success) return NotFound(new { message = $"Lead with id {id} not found." });

            return NoContent();
        }

        // POST: api/leads/5/convert
        [HttpPost("{id}/convert")]
        public async Task<IActionResult> ConvertToCustomer(int id)
        {
            var result = await _leadRepository.ConvertToCustomerAsync(id);
            if (result == null) return NotFound(new { message = $"Lead with id {id} not found." });

            return Ok(result);
        }
    }
}
