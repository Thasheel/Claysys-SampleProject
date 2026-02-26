using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MomGarden.API.Data;
using MomGarden.API.DTOs;

namespace MomGarden.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CustomerController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CustomerController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet("customers")]
        public async Task<IActionResult> GetAllUser()
        {
            var customers = await _context.Users
                .Select(u => new CustomersDto
                {   
                    Id=u.Id,
                    Name = u.Name,
                    Email = u.Email
                })
                .ToListAsync();

            return Ok(customers);
        }
    }
}