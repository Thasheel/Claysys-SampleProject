using MomGarden.API.Models;

public interface IPlantRepository
{
    Task<List<Plant>> GetAllAsync();
    Task<Plant> GetByIdAsync(int id);
    Task<Plant> AddAsync(Plant plant);
    Task<Plant> UpdateAsync(int id, Plant plant);
    Task<bool> DeleteAsync(int id);
}