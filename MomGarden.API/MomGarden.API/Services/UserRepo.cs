using MomGarden.API.Data;
using Microsoft.EntityFrameworkCore;
using MomGarden.API.Models;
namespace MomGarden.API.Services;

using Microsoft.AspNetCore.Identity;


public class UserRepo:IUserRepo
{

    private readonly AppDbContext _context;
    public readonly PasswordHasher<User> _passwordHahser;


    public UserRepo(AppDbContext context)
    {
        _context = context;
        _passwordHahser=new PasswordHasher<User>();
    }


    public async Task Register(User user)


    {

        user.PasswordHash = _passwordHahser.HashPassword(user, user.PasswordHash);

        _context.Users.Add(user);
        await _context.SaveChangesAsync();
    }


    public async Task<User?>Login(string email, string password)
    {

     var user= await _context.Users
            .FirstOrDefaultAsync(u => u.Email == email);

        if (user == null)
            return null;

        var result = _passwordHahser.VerifyHashedPassword(
            user,
            user.PasswordHash,
            password
        );

        return result == PasswordVerificationResult.Success
            ? user
            : null;


    }















}
