using Microsoft.AspNetCore.Mvc;
using MenuService.Data.Interfaces;
using MenuService.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MenuService.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class NutritionInfoController : ControllerBase
    {
        private readonly IGenericRepository<NutritionInfo> _nutritionInfoRepository;

        public NutritionInfoController(IGenericRepository<NutritionInfo> nutritionInfoRepository)
        {
            _nutritionInfoRepository = nutritionInfoRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<NutritionInfo>>> GetAll()
        {
            var nutritionInfos = await _nutritionInfoRepository.GetAllAsync();
            return Ok(nutritionInfos);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<NutritionInfo>> GetById(int id)
        {
            var nutritionInfo = await _nutritionInfoRepository.GetByIdAsync(id);
            if (nutritionInfo == null)
            {
                return NotFound();
            }
            return Ok(nutritionInfo);
        }

        [HttpPost]
        public async Task<ActionResult> Create([FromBody] NutritionInfo nutritionInfo)
        {
            if (nutritionInfo == null)
            {
                return BadRequest();
            }

            await _nutritionInfoRepository.InsertAsync(nutritionInfo);
            return CreatedAtAction(nameof(GetById), new { id = nutritionInfo.Id }, nutritionInfo);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] NutritionInfo nutritionInfo)
        {
            if (nutritionInfo == null || nutritionInfo.Id != id)
            {
                return BadRequest();
            }

            var existingNutritionInfo = await _nutritionInfoRepository.GetByIdAsync(id);
            if (existingNutritionInfo == null)
            {
                return NotFound();
            }

            await _nutritionInfoRepository.UpdateAsync(nutritionInfo);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var existingNutritionInfo = await _nutritionInfoRepository.GetByIdAsync(id);
            if (existingNutritionInfo == null)
            {
                return NotFound();
            }

            await _nutritionInfoRepository.DeleteAsync(id);
            return NoContent();
        }
    }
}
