using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;
using Application.DTOs;
using Domain.Interfaces;
using Domain.Models;

namespace Application.Services
{


    public class UserService
    {
        private readonly IUserRepository _repository;

        public UserService(IUserRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<UserDto>> GetAllAsync()
        {
            var users = await _repository.GetAllAsync();
            return users.Select(u => new UserDto
            {
                Id = u.Id,
                Username = u.Username,
                Email = u.Email,
                Role = u.Role
            });
        }

        public async Task<UserDto?> GetByIdAsync(string id)
        {
            var user = await _repository.GetByIdAsync(id);
            if (user == null) return null;

            return new UserDto
            {
                Id = user.Id,
                Username = user.Username,
                Email = user.Email,
                Role = user.Role
            };
        }

        public async Task CreateAsync(CreateUserDto Dto)
        {
            var user = new User
            {
                Id = Guid.NewGuid().ToString(),
                Username = Dto.Username,
                Email = Dto.Email,
                Password = Dto.Password,
                Role = Dto.Role,
                CreatedAt = DateTime.UtcNow
            };

            await _repository.AddAsync(user);
        }

        public async Task DeleteAsync(string id)
        {
            await _repository.DeleteAsync(id);
        }
    }

}
