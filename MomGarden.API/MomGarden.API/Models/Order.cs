namespace MomGarden.API.Models
{
    public class Order
    {
        public int Id { get; set; }

        public int UserId { get; set; }

        // Address
        public string FullName { get; set; }
        public string Phone { get; set; }
        public string Pincode { get; set; }
        public string City { get; set; }
        public string State { get; set; }
        public string StreetAddress { get; set; }

        // Payment
        public string PaymentMethod { get; set; }

        public decimal TotalAmount { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        public List<OrderItem> OrderItems { get; set; }
        public string Status { get; set; } = "Pending";

      
    }
}
