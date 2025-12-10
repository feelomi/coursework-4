using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace Domain.Models
{

    public class User
    {
        public string Id { get; set; } // MongoDB _id
        public string Username { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public string Role { get; set; } // customer, admin, waiter, chef
        public DateTime CreatedAt { get; set; }
    }

}
