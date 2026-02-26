using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MomGarden.API.Data;

namespace MomGarden.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ContactController : ControllerBase
    {
        private readonly AppDbContext _context;

        public ContactController(AppDbContext context)
        {
            _context = context;


        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var contacts = await _context.Contacts
                .Select(c => new
                {
                    c.Id,
                    c.FullName,
                    c.Email,
                    c.PhoneNumber,
                    c.Message
                })
                .ToListAsync();

            return Ok(contacts);
        }

        [HttpPost]
        public async Task<IActionResult> Create(Contact contact)
        {
            _context.Contacts.Add(contact);
            await _context.SaveChangesAsync();

            return Ok(new { message = "Contact saved successfully" });
        }
    }
}