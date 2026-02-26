using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace MomGarden.API.Models
{
    public class CartItem
    {
        [Key]
        public int Id { get; set; }

     
        [ForeignKey("User")]
        public int UserId { get; set; }

        [ForeignKey("Plant")]
        public int PlantId { get; set; }

        public int Quantity { get; set; }

        public User? User { get; set; }  
        public Plant? Plant { get; set; } 
    }
}