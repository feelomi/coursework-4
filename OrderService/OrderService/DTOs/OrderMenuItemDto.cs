namespace OrderService.DTOs
{
    public class OrderMenuItemDto
    {
        public int OrderId { get; set; }
        public int MenuItemId { get; set; }
        public int Quantity { get; set; }
        public MenuItemDto? MenuItem { get; set; }
    }

    public class OrderMenuItemCreateDto

    {
        public int OrderId { get; set; }
        public int MenuItemId { get; set; }
        public int Quantity { get; set; }
    }

    public class OrderMenuItemUpdateDto
    {
        public int Quantity { get; set; }
    }
}
