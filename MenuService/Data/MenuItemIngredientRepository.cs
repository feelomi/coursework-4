using MenuService.Data.Interfaces;
using MenuService.Data.Repositories;
using MenuService.Models;

namespace MenuService.Data
{
    public class MenuItemIngredientRepository : GenericRepository<MenuItemIngredient>, IGenericRepository<MenuItemIngredient>
    {
        public MenuItemIngredientRepository(string connectionString) : base(connectionString)
        {
        }
    }
}
