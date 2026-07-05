using CRM.API.DTOs.Deal;
using CRM.API.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace CRM.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    [Authorize]
    public class DealsController : ControllerBase
    {
        private readonly IDealRepository _dealRepository;

        public DealsController(IDealRepository dealRepository)
        {
            _dealRepository = dealRepository;
        }

        // GET: api/deals?stage=Won&customerId=1
        [HttpGet]
        public async Task<IActionResult> GetAll([FromQuery] string? stage, [FromQuery] int? customerId)
        {
            var deals = await _dealRepository.GetAllAsync(stage, customerId);
            return Ok(deals);
        }

        // GET: api/deals/5
        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var deal = await _dealRepository.GetByIdAsync(id);
            if (deal == null) return NotFound(new { message = $"Deal with id {id} not found." });
            return Ok(deal);
        }

        // POST: api/deals
        [HttpPost]
        public async Task<IActionResult> Create([FromBody] CreateDealDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var deal = await _dealRepository.CreateAsync(dto);
            return CreatedAtAction(nameof(GetById), new { id = deal.Id }, deal);
        }

        // PUT: api/deals/5
        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, [FromBody] UpdateDealDto dto)
        {
            if (!ModelState.IsValid) return BadRequest(ModelState);

            var updated = await _dealRepository.UpdateAsync(id, dto);
            if (updated == null) return NotFound(new { message = $"Deal with id {id} not found." });

            return Ok(updated);
        }

        // DELETE: api/deals/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _dealRepository.DeleteAsync(id);
            if (!success) return NotFound(new { message = $"Deal with id {id} not found." });

            return NoContent();
        }
    }
}
