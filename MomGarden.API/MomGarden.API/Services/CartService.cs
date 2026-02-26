using Microsoft.EntityFrameworkCore;
using MomGarden.API.Data;
using MomGarden.API.Models;

namespace MomGarden.API.Services
{
    public class CartService : ICartService
    {
        private readonly AppDbContext _context;

        public CartService(AppDbContext context)
        {
            _context = context;
        }

        public async Task<CartItem> AddAsync(CartItem item)
        {
            var existingItem = await _context.Carts
                .FirstOrDefaultAsync(c =>
                    c.UserId == item.UserId &&
                    c.PlantId == item.PlantId);

            if (existingItem != null)
            {
                existingItem.Quantity += item.Quantity;
                await _context.SaveChangesAsync();
                return existingItem;
            }

            _context.Carts.Add(item);
            await _context.SaveChangesAsync();
            return item;
        }

     
        public async Task<List<CartItem>> GetUserCartAsync(int userId)
        {
            return await _context.Carts
                .Include(c => c.Plant)
                .Where(c => c.UserId == userId)
                .ToListAsync();
        }

      
        public async Task<bool> DeleteAsync(int id)
        {
            var cartItem = await _context.Carts.FindAsync(id);

            if (cartItem == null)
                return false;

            _context.Carts.Remove(cartItem);
            await _context.SaveChangesAsync();
            return true;
        }
    }
}