using OrderService.Models;

namespace OrderService.Data
{
    public class OrderRepository : GenericRepository<Order>, IOrderRepository
    {
        public OrderRepository(OrderDbContext context) : base(context) { }
        // Реалізуйте специфічні методи для Order, якщо потрібно
    }

    public class MenuItemRepository : GenericRepository<MenuItem>, IMenuItemRepository
    {
        public MenuItemRepository(OrderDbContext context) : base(context) { }
        // Реалізуйте специфічні методи для MenuItem, якщо потрібно
    }

    public class OrderMenuItemRepository : GenericRepository<OrderMenuItem>, IOrderMenuItemRepository
    {
        public OrderMenuItemRepository(OrderDbContext context) : base(context) { }
        // Реалізуйте специфічні методи для OrderMenuItem, якщо потрібно
    }

    public class PaymentRepository : GenericRepository<Payment>, IPaymentRepository
    {
        public PaymentRepository(OrderDbContext context) : base(context) { }
        // Реалізуйте специфічні методи для Payment, якщо потрібно
    }
}
