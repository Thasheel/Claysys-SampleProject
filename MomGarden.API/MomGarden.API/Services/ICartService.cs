using MomGarden.API.Models;

namespace MomGarden.API.Services
{
    public interface ICartService
    {
        Task<CartItem> AddAsync(CartItem item);

        Task<bool> DeleteAsync(int id);

        Task<List<CartItem>> GetUserCartAsync(int userId);
    }
}