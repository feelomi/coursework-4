namespace OrderService.Models
{
    public class Order
    {
        public int Id { get; set; }
        public DateTime OrderDate { get; set; }
        public string CustomerName { get; set; } = string.Empty;
        public decimal TotalAmount { get; set; }
        public string Status { get; set; } = string.Empty;

        public int? PaymentId { get; set; }
        public Payment? Payment { get; set; }

        public ICollection<OrderMenuItem> OrderMenuItems { get; set; } = new List<OrderMenuItem>();
    }
}
