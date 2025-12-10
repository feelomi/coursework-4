namespace MenuService.Models
{
    public class MenuItemIngredient
    {
        public int Id { get; set; }
        public int IngredientId { get; set; }
        public decimal Quantity { get; set; }
        public string MeasurementUnit { get; set; }
    }
}
