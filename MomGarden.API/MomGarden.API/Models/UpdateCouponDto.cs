namespace MomGarden.API.Models
{
    public class UpdateCouponDto
    {
        public string Code { get; set; }

        public decimal DiscountPercentage { get; set; }

        public DateTime ExpiryDate { get; set; }

        public bool IsActive { get; set; }
    }
}
