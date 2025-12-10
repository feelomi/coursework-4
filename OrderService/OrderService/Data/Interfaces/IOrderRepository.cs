using OrderService.Models;

namespace OrderService.Data
{
    public interface IOrderRepository : IGenericRepository<Order>
    {
        // Додайте специфічні методи для Order, якщо потрібно
    }

    public interface IMenuItemRepository : IGenericRepository<MenuItem>
    {
        // Додайте специфічні методи для MenuItem, якщо потрібно
    }

    public interface IOrderMenuItemRepository : IGenericRepository<OrderMenuItem>
    {
        // Додайте специфічні методи для OrderMenuItem, якщо потрібно
    }

    public interface IPaymentRepository : IGenericRepository<Payment>
    {
        // Додайте специфічні методи для Payment, якщо потрібно
    }
}
