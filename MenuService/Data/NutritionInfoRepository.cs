using MenuService.Data.Interfaces;
using MenuService.Data.Repositories;
using MenuService.Models;

namespace MenuService.Data
{
    public class NutritionInfoRepository : GenericRepository<NutritionInfo>, IGenericRepository<NutritionInfo>
    {
        public NutritionInfoRepository(string connectionString) : base(connectionString)
        {
          

        }
        protected string GenerateInsertQuery()
        {
            var properties = typeof(NutritionInfo).GetProperties(); // Do not filter out "Id"
            var columnNames = string.Join(", ", properties.Select(p => p.Name));
            var parameterNames = string.Join(", ", properties.Select(p => "@" + p.Name));
            return $"INSERT INTO {typeof(NutritionInfo).Name}s ({columnNames}) VALUES ({parameterNames})";
        }


    }
}
