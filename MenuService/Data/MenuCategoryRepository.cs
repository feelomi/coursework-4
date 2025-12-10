using MenuService.Data.Interfaces;
using MenuService.Data.Repositories;
using MenuService.Models;

namespace MenuService.Data
{
    public class MenuCategoryRepository : GenericRepository<MenuCategory>, IGenericRepository<MenuCategory>
    {
        public MenuCategoryRepository(string connectionString) : base(connectionString)
        {
        }
    }
}
