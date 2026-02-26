namespace MomGarden.API.DTOs
{
    public class CheckoutDto
    {
        public int UserId { get; set; }

        public string FullName { get; set; }
        public string Phone { get; set; }
        public string Pincode { get; set; }
        public string City { get; set; }
        public string State { get; set; }
        public string StreetAddress { get; set; }

        public string PaymentMethod { get; set; }
    }
}
