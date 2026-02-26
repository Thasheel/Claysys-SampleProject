using Microsoft.AspNetCore.Mvc;
using MomGarden.API.Models;

namespace MomGarden.API.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class PlantsController : ControllerBase
    {
        private readonly IPlantRepository _repo;

        public PlantsController(IPlantRepository repo)
        {
            _repo = repo;
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var plants = await _repo.GetAllAsync();
            return Ok(plants);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var plant = await _repo.GetByIdAsync(id);

            if (plant == null)
                return NotFound();

            return Ok(plant);
        }

       
        [HttpPost]
        public async Task<IActionResult> Add(Plant plant)
        {
            var created = await _repo.AddAsync(plant);
            return CreatedAtAction(nameof(GetById), new { id = created.PlantId }, created);
        }

        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, Plant plant)
        {
            var updated = await _repo.UpdateAsync(id, plant);

            if (updated == null)
                return Ok(new { message = "No Found " });

            return Ok(updated);
        }

        
        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var deleted = await _repo.DeleteAsync(id);

            if (!deleted)
                return NotFound();

            return Ok(new { message = "Plant deleted successfully" });
        }
    }
}