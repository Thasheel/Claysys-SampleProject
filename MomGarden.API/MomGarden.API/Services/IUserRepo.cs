using MomGarden.API.Models;


namespace MomGarden.API.Services
{
    public interface IUserRepo
    {


        Task Register(User user);

        Task<User?> Login(string email,string password);








    }
}
