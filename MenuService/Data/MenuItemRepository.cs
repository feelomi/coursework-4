using MenuService.Data.Interfaces;
using MenuService.Data.Repositories;
using MenuService.Models;

namespace MenuService.Data
{
    public class MenuItemRepository : GenericRepository<MenuItem>, IGenericRepository<MenuItem>
    {
        public MenuItemRepository(string connectionString) : base(connectionString)
        {
        }
    }
}
