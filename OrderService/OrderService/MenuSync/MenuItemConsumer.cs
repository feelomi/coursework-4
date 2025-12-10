using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.DependencyInjection;
using RabbitMQ.Client;
using RabbitMQ.Client.Events;
using System.Text;
using System.Text.Json;
using System.Threading;
using System.Threading.Tasks;
using OrderService.Models;
using OrderService.Data;


namespace OrderService.MenuSync
{
    public class MenuItemConsumer : BackgroundService
    {
        private readonly IServiceProvider _serviceProvider;
        private readonly string _hostName = "localhost";
        private readonly int _port = 5672;
        private readonly string _queueName = "menuitem-queue";
        private IConnection _connection;
        private IModel _channel;

        public MenuItemConsumer(IServiceProvider serviceProvider)
        {
            _serviceProvider = serviceProvider;
        }

        protected override Task ExecuteAsync(CancellationToken stoppingToken)
        {
            var factory = new ConnectionFactory() { HostName = _hostName, Port = _port };
            _connection = factory.CreateConnection();
            _channel = _connection.CreateModel();

            _channel.QueueDeclare(queue: _queueName,
                                 durable: false,
                                 exclusive: false,
                                 autoDelete: false,
                                 arguments: null);

            var consumer = new EventingBasicConsumer(_channel);
            consumer.Received += (model, ea) =>
            {
                var body = ea.Body.ToArray();
                var message = Encoding.UTF8.GetString(body);
                var menuItemMessage = JsonSerializer.Deserialize<MenuItemMessage>(message);

                if (menuItemMessage != null)
                {
                    HandleMenuItemMessage(menuItemMessage);
                }
            };

            _channel.BasicConsume(queue: _queueName,
                                 autoAck: true,
                                 consumer: consumer);

            return Task.CompletedTask;
        }

        private void HandleMenuItemMessage(MenuItemMessage message)
        {
            using var scope = _serviceProvider.CreateScope();
            var db = scope.ServiceProvider.GetRequiredService<OrderDbContext>();

            var item = message.MenuItem;

            switch (message.Operation)
            {
                case MenuItemOperation.Create:
                    if (!db.MenuItems.Any(m => m.Id == item.Id))
                    {
                        db.MenuItems.Add(item);
                        db.SaveChanges();
                    }
                    break;
                case MenuItemOperation.Update:
                    var existing = db.MenuItems.FirstOrDefault(m => m.Id == item.Id);
                    if (existing != null)
                    {
                        existing.Name = item.Name;
                        existing.Price = item.Price;
                        db.SaveChanges();
                    }
                    break;
                case MenuItemOperation.Delete:
                    var toDelete = db.MenuItems.FirstOrDefault(m => m.Id == item.Id);
                    if (toDelete != null)
                    {
                        db.MenuItems.Remove(toDelete);
                        db.SaveChanges();
                    }
                    break;
            }
        }

        public override void Dispose()
        {
            _channel?.Close();
            _connection?.Close();
            base.Dispose();
        }
    }
}
