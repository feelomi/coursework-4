using Microsoft.AspNetCore.Mvc;
using OrderService.Models;
using OrderService.DTOs;
using OrderService.Data;

using AutoMapper;
using Microsoft.EntityFrameworkCore;

namespace OrderService.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class OrderMenuItemController : ControllerBase
    {
        private readonly OrderDbContext _context;
        private readonly IMapper _mapper;

        public OrderMenuItemController(OrderDbContext context, IMapper mapper)
        {
            _context = context;
            _mapper = mapper;
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<OrderMenuItemDto>>> GetOrderMenuItems()
        {
            var items = await _context.OrderMenuItems
                .Include(omi => omi.MenuItem)
                .ToListAsync();
            return Ok(_mapper.Map<IEnumerable<OrderMenuItemDto>>(items));
        }

        [HttpGet("{orderId:int}/{menuItemId:int}")]
        public async Task<ActionResult<OrderMenuItemDto>> GetOrderMenuItem(int orderId, int menuItemId)
        {
            var item = await _context.OrderMenuItems
                .Include(omi => omi.MenuItem)
                .FirstOrDefaultAsync(omi => omi.OrderId == orderId && omi.MenuItemId == menuItemId);

            if (item == null) return NotFound();
            return Ok(_mapper.Map<OrderMenuItemDto>(item));
        }

        [HttpPost]
        public async Task<ActionResult<OrderMenuItemDto>> CreateOrderMenuItem(OrderMenuItemCreateDto dto)
        {
            // You may want to validate that the referenced Order and MenuItem exist
            var orderMenuItem = _mapper.Map<OrderMenuItem>(dto);
            _context.OrderMenuItems.Add(orderMenuItem);
            await _context.SaveChangesAsync();
            // Return composite key in route values
            return CreatedAtAction(nameof(GetOrderMenuItem), new { orderId = orderMenuItem.OrderId, menuItemId = orderMenuItem.MenuItemId }, _mapper.Map<OrderMenuItemDto>(orderMenuItem));
        }

        [HttpPut("{orderId:int}/{menuItemId:int}")]
        public async Task<IActionResult> UpdateOrderMenuItem(int orderId, int menuItemId, OrderMenuItemUpdateDto dto)
        {
            var orderMenuItem = await _context.OrderMenuItems
                .FirstOrDefaultAsync(omi => omi.OrderId == orderId && omi.MenuItemId == menuItemId);

            if (orderMenuItem == null) return NotFound();
            _mapper.Map(dto, orderMenuItem);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpDelete("{orderId:int}/{menuItemId:int}")]
        public async Task<IActionResult> DeleteOrderMenuItem(int orderId, int menuItemId)
        {
            var orderMenuItem = await _context.OrderMenuItems
                .FirstOrDefaultAsync(omi => omi.OrderId == orderId && omi.MenuItemId == menuItemId);

            if (orderMenuItem == null) return NotFound();
            _context.OrderMenuItems.Remove(orderMenuItem);
            await _context.SaveChangesAsync();
            return NoContent();
        }

        [HttpPost("add-to-order")]
        public async Task<ActionResult<OrderMenuItemDto>> AddMenuItemToOrder(int orderId, int menuItemId, int quantity)
        {
            // Check if the order exists
            var order = await _context.Orders.FindAsync(orderId);
            if (order == null)
                return NotFound($"Order with ID {orderId} not found.");

            // Check if the menu item exists
            var menuItem = await _context.MenuItems.FindAsync(menuItemId);
            if (menuItem == null)
                return NotFound($"MenuItem with ID {menuItemId} not found.");

            // Check if the item is already in the order
            var orderMenuItem = await _context.OrderMenuItems
                .FirstOrDefaultAsync(omi => omi.OrderId == orderId && omi.MenuItemId == menuItemId);

            if (orderMenuItem != null)
            {
                // If exists, update quantity
                orderMenuItem.Quantity += quantity;
            }
            else
            {
                // If not, create new
                orderMenuItem = new OrderMenuItem
                {
                    OrderId = orderId,
                    MenuItemId = menuItemId,
                    Quantity = quantity
                };
                _context.OrderMenuItems.Add(orderMenuItem);
            }

            await _context.SaveChangesAsync();

            // Return the created/updated item
            var dto = _mapper.Map<OrderMenuItemDto>(orderMenuItem);
            return Ok(dto);
        }
    }
}
