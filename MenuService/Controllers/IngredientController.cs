using Microsoft.AspNetCore.Mvc;
using MenuService.Data.Interfaces;
using MenuService.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MenuService.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class IngredientController : ControllerBase
    {
        private readonly IGenericRepository<Ingredient> _ingredientRepository;

        public IngredientController(IGenericRepository<Ingredient> ingredientRepository)
        {
            _ingredientRepository = ingredientRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<Ingredient>>> GetAll()
        {
            var ingredients = await _ingredientRepository.GetAllAsync();
            return Ok(ingredients);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<Ingredient>> GetById(int id)
        {
            var ingredient = await _ingredientRepository.GetByIdAsync(id);
            if (ingredient == null)
            {
                return NotFound();
            }
            return Ok(ingredient);
        }

        [HttpPost]
        public async Task<ActionResult> Create([FromBody] Ingredient ingredient)
        {
            if (ingredient == null)
            {
                return BadRequest();
            }

            await _ingredientRepository.InsertAsync(ingredient);
            return CreatedAtAction(nameof(GetById), new { id = ingredient.Id }, ingredient);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] Ingredient ingredient)
        {
            if (ingredient == null || ingredient.Id != id)
            {
                return BadRequest();
            }

            var existingIngredient = await _ingredientRepository.GetByIdAsync(id);
            if (existingIngredient == null)
            {
                return NotFound();
            }

            await _ingredientRepository.UpdateAsync(ingredient);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var existingIngredient = await _ingredientRepository.GetByIdAsync(id);
            if (existingIngredient == null)
            {
                return NotFound();
            }

            await _ingredientRepository.DeleteAsync(id);
            return NoContent();
        }
    }
}
