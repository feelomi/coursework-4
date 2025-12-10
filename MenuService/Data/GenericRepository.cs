using System.Collections.Generic;
using System.Data;
using System.Data.SqlClient;
using System.Threading.Tasks;
using Dapper;
using MenuService.Data.Interfaces;
using Microsoft.Data.SqlClient;

namespace MenuService.Data.Repositories
{
    public class GenericRepository<T> : IGenericRepository<T> where T : class
    {
        private readonly string _connectionString;

        public GenericRepository(string connectionString)
        {
            _connectionString = connectionString;
        }

        private IDbConnection CreateConnection()
        {
            return new SqlConnection(_connectionString);
        }

        public async Task<IEnumerable<T>> GetAllAsync()
        {
            using (var connection = CreateConnection())
            {
                string query = $"SELECT * FROM {typeof(T).Name}s"; // Assumes table name is plural of class name
                return await connection.QueryAsync<T>(query);
            }
        }

        public async Task<T> GetByIdAsync(object id)
        {
            using (var connection = CreateConnection())
            {
                string query = $"SELECT * FROM {typeof(T).Name}s WHERE Id = @Id";
                return await connection.QuerySingleOrDefaultAsync<T>(query, new { Id = id });
            }
        }

        public async Task<int> InsertAsync(T entity)
        {
            using (var connection = CreateConnection())
            {
                string query = GenerateInsertQuery();
                return await connection.ExecuteAsync(query, entity);
            }
        }

        public async Task<int> UpdateAsync(T entity)
        {
            using (var connection = CreateConnection())
            {
                string query = GenerateUpdateQuery();
                return await connection.ExecuteAsync(query, entity);
            }
        }

        public async Task<int> DeleteAsync(object id)
        {
            using (var connection = CreateConnection())
            {
                string query = $"DELETE FROM {typeof(T).Name}s WHERE Id = @Id";
                return await connection.ExecuteAsync(query, new { Id = id });
            }
        }

        private string GenerateInsertQuery()
        {
            var properties = typeof(T).GetProperties().Where(p => p.Name != "Id");
            var columnNames = string.Join(", ", properties.Select(p => p.Name));
            var parameterNames = string.Join(", ", properties.Select(p => "@" + p.Name));
            return $"INSERT INTO {typeof(T).Name}s ({columnNames}) VALUES ({parameterNames})";
        }

        private string GenerateUpdateQuery()
        {
            var properties = typeof(T).GetProperties().Where(p => p.Name != "Id");
            var setClause = string.Join(", ", properties.Select(p => $"{p.Name} = @{p.Name}"));
            return $"UPDATE {typeof(T).Name}s SET {setClause} WHERE Id = @Id";
        }
    }
}
