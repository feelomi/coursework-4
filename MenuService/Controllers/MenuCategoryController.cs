using Microsoft.AspNetCore.Mvc;
using MenuService.Data.Interfaces;
using MenuService.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MenuService.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MenuCategoryController : ControllerBase
    {
        private readonly IGenericRepository<MenuCategory> _menuCategoryRepository;

        public MenuCategoryController(IGenericRepository<MenuCategory> menuCategoryRepository)
        {
            _menuCategoryRepository = menuCategoryRepository;
        }

        // GET: api/MenuCategory
        [HttpGet]
        public async Task<ActionResult<IEnumerable<MenuCategory>>> GetAll()
        {
            var categories = await _menuCategoryRepository.GetAllAsync();
            return Ok(categories);
        }

        // GET: api/MenuCategory/{id}
        [HttpGet("{id}")]
        public async Task<ActionResult<MenuCategory>> GetById(int id)
        {
            var category = await _menuCategoryRepository.GetByIdAsync(id);
            if (category == null)
            {
                return NotFound();
            }
            return Ok(category);
        }

        [HttpPost]
        public async Task<ActionResult> Create([FromBody] MenuCategory menuCategory)
        {
            if (menuCategory == null)
            {
                return BadRequest();
            }

            await _menuCategoryRepository.InsertAsync(menuCategory);
            return CreatedAtAction(nameof(GetById), new { id = menuCategory.Id }, menuCategory); 
        }

        // PUT: api/MenuCategory/{id}
        [HttpPut("{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] MenuCategory menuCategory)
        {
            if (menuCategory == null || menuCategory.Id != id)
            {
                return BadRequest();
            }

            var existingCategory = await _menuCategoryRepository.GetByIdAsync(id);
            if (existingCategory == null)
            {
                return NotFound();
            }

            await _menuCategoryRepository.UpdateAsync(menuCategory);
            return NoContent();
        }

        // DELETE: api/MenuCategory/{id}
        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var existingCategory = await _menuCategoryRepository.GetByIdAsync(id);
            if (existingCategory == null)
            {
                return NotFound();
            }

            await _menuCategoryRepository.DeleteAsync(id);
            return NoContent();
        }
    }
}
