namespace OrderService.Models
{
    public class MenuItem
    {
        public int Id { get; set; }
        public string Name { get; set; } = string.Empty;
        public decimal Price { get; set; }

        public ICollection<OrderMenuItem> OrderMenuItems { get; set; } = new List<OrderMenuItem>();
    }
}
