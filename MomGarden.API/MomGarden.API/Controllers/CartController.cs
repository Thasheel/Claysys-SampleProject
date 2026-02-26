using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MomGarden.API.Data;
using MomGarden.API.Models;

[Route("api/[controller]")]
[ApiController]
public class CartController : ControllerBase
{
    private readonly AppDbContext _context;

    public CartController(AppDbContext context)
    {
        _context = context;
    }


    [HttpGet]
    public async Task<IActionResult> GetCartItems()
    {
        var items = await _context.Carts
            .Include(c => c.Plant)   
            .Select(c => new
            {
                c.Id,
                c.PlantId,
                PlantName = c.Plant.Name,
                Price = c.Plant.Price,
                image=c.Plant.ImageUrl, 
                c.Quantity,
                ItemTotal = c.Quantity * c.Plant.Price
            })
            .ToListAsync();

        return Ok(items);
    }



    [HttpPost]
    public async Task<IActionResult> AddToCart([FromBody] CartItem item)
    {
        var existingItem = await _context.Carts
            .FirstOrDefaultAsync(x =>
                x.UserId == item.UserId &&
                x.PlantId == item.PlantId);

        if (existingItem != null)
        {
            existingItem.Quantity += item.Quantity;
            await _context.SaveChangesAsync();
            return Ok(existingItem);
        }

        _context.Carts.Add(item);
        await _context.SaveChangesAsync();

        return Ok(item);
    }

  
    [HttpDelete("{id}")]
    public async Task<IActionResult> RemoveFromCart(int id)
    {
        var item = await _context.Carts.FindAsync(id);

        if (item == null)
            return NotFound();

        _context.Carts.Remove(item);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}