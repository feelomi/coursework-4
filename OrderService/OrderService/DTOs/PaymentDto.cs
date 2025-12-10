namespace OrderService.DTOs
{
    public class PaymentDto
    {
        public int Id { get; set; }
        public DateTime PaymentDate { get; set; }
        public string PaymentMethod { get; set; } = string.Empty;
        public decimal AmountPaid { get; set; }
        public bool IsSuccessful { get; set; }
    }

    public class PaymentCreateDto
    {
        public DateTime PaymentDate { get; set; }
        public string PaymentMethod { get; set; } = string.Empty;
        public decimal AmountPaid { get; set; }
        public bool IsSuccessful { get; set; }
    }

    public class PaymentUpdateDto
    {
        public DateTime PaymentDate { get; set; }
        public string PaymentMethod { get; set; } = string.Empty;
        public decimal AmountPaid { get; set; }
        public bool IsSuccessful { get; set; }
    }
}
