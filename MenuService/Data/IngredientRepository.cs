using MenuService.Data.Interfaces;
using MenuService.Data.Repositories;
using MenuService.Models;

namespace MenuService.Data
{
    public class IngredientRepository : GenericRepository<Ingredient>, IGenericRepository<Ingredient>
    {
        public IngredientRepository(string connectionString) : base(connectionString)
        {
        }
    }
}
