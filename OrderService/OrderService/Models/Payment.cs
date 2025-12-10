namespace OrderService.Models
{
    public class Payment
    {
        public int Id { get; set; }
        public DateTime PaymentDate { get; set; }
        public string PaymentMethod { get; set; } = string.Empty;
        public decimal AmountPaid { get; set; }
        public bool IsSuccessful { get; set; }

        public ICollection<Order> Orders { get; set; } = new List<Order>();
    }
}
