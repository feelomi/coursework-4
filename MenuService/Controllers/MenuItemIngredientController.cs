using Microsoft.AspNetCore.Mvc;
using MenuService.Data.Interfaces;
using MenuService.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MenuService.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MenuItemIngredientController : ControllerBase
    {
        private readonly IGenericRepository<MenuItemIngredient> _menuItemIngredientRepository;

        public MenuItemIngredientController(IGenericRepository<MenuItemIngredient> menuItemIngredientRepository)
        {
            _menuItemIngredientRepository = menuItemIngredientRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<MenuItemIngredient>>> GetAll()
        {
            var menuItemIngredients = await _menuItemIngredientRepository.GetAllAsync();
            return Ok(menuItemIngredients);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<MenuItemIngredient>> GetById(int id)
        {
            var menuItemIngredient = await _menuItemIngredientRepository.GetByIdAsync(id);
            if (menuItemIngredient == null)
            {
                return NotFound();
            }
            return Ok(menuItemIngredient);
        }

        [HttpPost]
        public async Task<ActionResult> Create([FromBody] MenuItemIngredient menuItemIngredient)
        {
            if (menuItemIngredient == null)
            {
                return BadRequest();
            }

            await _menuItemIngredientRepository.InsertAsync(menuItemIngredient);
            return CreatedAtAction(nameof(GetById), new { id = menuItemIngredient.Id }, menuItemIngredient);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] MenuItemIngredient menuItemIngredient)
        {
            if (menuItemIngredient == null || menuItemIngredient.Id != id)
            {
                return BadRequest();
            }

            var existingMenuItemIngredient = await _menuItemIngredientRepository.GetByIdAsync(id);
            if (existingMenuItemIngredient == null)
            {
                return NotFound();
            }

            await _menuItemIngredientRepository.UpdateAsync(menuItemIngredient);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var existingMenuItemIngredient = await _menuItemIngredientRepository.GetByIdAsync(id);
            if (existingMenuItemIngredient == null)
            {
                return NotFound();
            }

            await _menuItemIngredientRepository.DeleteAsync(id);
            return NoContent();
        }
    }
}
