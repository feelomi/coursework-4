using Microsoft.AspNetCore.Mvc;
using MenuService.Data.Interfaces;
using MenuService.Models;
using System.Collections.Generic;
using System.Threading.Tasks;

namespace MenuService.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class MenuItemController : ControllerBase
    {
        private readonly IGenericRepository<MenuItem> _menuItemRepository;

        public MenuItemController(IGenericRepository<MenuItem> menuItemRepository)
        {
            _menuItemRepository = menuItemRepository;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<MenuItem>>> GetAll()
        {
            var menuItems = await _menuItemRepository.GetAllAsync();
            return Ok(menuItems);
        }

        [HttpGet("{id}")]
        public async Task<ActionResult<MenuItem>> GetById(int id)
        {
            var menuItem = await _menuItemRepository.GetByIdAsync(id);
            if (menuItem == null)
            {
                return NotFound();
            }
            return Ok(menuItem);
        }

        [HttpPost]
        public async Task<ActionResult> Create([FromBody] MenuItem menuItem)
        {
            if (menuItem == null)
            {
                return BadRequest();
            }

            await _menuItemRepository.InsertAsync(menuItem);
            return CreatedAtAction(nameof(GetById), new { id = menuItem.Id }, menuItem);
        }

        [HttpPut("{id}")]
        public async Task<ActionResult> Update(int id, [FromBody] MenuItem menuItem)
        {
            if (menuItem == null || menuItem.Id != id)
            {
                return BadRequest();
            }

            var existingMenuItem = await _menuItemRepository.GetByIdAsync(id);
            if (existingMenuItem == null)
            {
                return NotFound();
            }

            await _menuItemRepository.UpdateAsync(menuItem);
            return NoContent();
        }

        [HttpDelete("{id}")]
        public async Task<ActionResult> Delete(int id)
        {
            var existingMenuItem = await _menuItemRepository.GetByIdAsync(id);
            if (existingMenuItem == null)
            {
                return NotFound();
            }

            await _menuItemRepository.DeleteAsync(id);
            return NoContent();
        }
    }
}
