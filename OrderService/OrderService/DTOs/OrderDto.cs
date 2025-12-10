namespace OrderService.DTOs
{
    public class OrderDto
    {
        public int Id { get; set; }
        public DateTime OrderDate { get; set; }
        public string CustomerName { get; set; } = string.Empty;
        public decimal TotalAmount { get; set; }
        public string Status { get; set; } = string.Empty;
        public int? PaymentId { get; set; }
        public List<OrderMenuItemDto> OrderMenuItems { get; set; } = new();
    }

    public class OrderCreateDto
    {
        public DateTime OrderDate { get; set; }
        public string CustomerName { get; set; } = string.Empty;
        public decimal TotalAmount { get; set; }
        public string Status { get; set; } = string.Empty;
        public int? PaymentId { get; set; }
        public List<OrderMenuItemCreateDto> OrderMenuItems { get; set; } = new();
    }

    public class OrderUpdateDto
    {
        public DateTime OrderDate { get; set; }
        public string CustomerName { get; set; } = string.Empty;
        public decimal TotalAmount { get; set; }
        public string Status { get; set; } = string.Empty;
        public int? PaymentId { get; set; }
        public List<OrderMenuItemUpdateDto>? OrderMenuItems { get; set; }
    }
}
