using Microsoft.EntityFrameworkCore;
using MomGarden.API.Data;
using MomGarden.API.Models;

public class PlantRepository : IPlantRepository
{
    private readonly AppDbContext _context;

    public PlantRepository(AppDbContext context)
    {
        _context = context;
    }

    public async Task<List<Plant>> GetAllAsync()
    {
        return await _context.Plants.ToListAsync();
    }

 
    public async Task<Plant> GetByIdAsync(int id)
    {
        return await _context.Plants.FindAsync(id);
    }

    public async Task<Plant> AddAsync(Plant plant)
    {
        _context.Plants.Add(plant);
        await _context.SaveChangesAsync();
        return plant;
    }

   
    public async Task<Plant> UpdateAsync(int id, Plant plant)
    {
        var existingPlant = await _context.Plants.FindAsync(id);

        if (existingPlant == null)
            return null;

        existingPlant.Name = plant.Name;
        existingPlant.Price = plant.Price;
        existingPlant.Stock = plant.Stock;
        existingPlant.ImageUrl = plant.ImageUrl;

        await _context.SaveChangesAsync();

        return existingPlant;
    }

 
    public async Task<bool> DeleteAsync(int id)
    {
        var plant = await _context.Plants.FindAsync(id);

        if (plant == null)
            return false;

        _context.Plants.Remove(plant);
        await _context.SaveChangesAsync();

        return true;
    }
}