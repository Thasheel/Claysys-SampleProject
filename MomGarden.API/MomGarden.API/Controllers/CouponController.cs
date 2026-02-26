using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MomGarden.API.Data;
using MomGarden.API.DTOs;
using MomGarden.API.Models;

namespace MomGarden.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class CouponController : ControllerBase
    {
        private readonly AppDbContext _context;

        public CouponController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("validate")]
        public async Task<IActionResult> ValidateCoupon([FromBody] string code)
        {
            var coupon = await _context.Coupons
                .FirstOrDefaultAsync(c => c.Code == code
                                       && c.IsActive
                                       && c.ExpiryDate >= DateTime.Now);

            if (coupon == null)
                return BadRequest(new { message = "Invalid or Expired Coupon" });

            return Ok(new
            {
                discount = coupon.DiscountPercentage
            });
        }
        [HttpGet]
        public  async Task<IActionResult> GetAll()
        {
            var coupon = await _context.Coupons
                .ToListAsync();
            return Ok(coupon);
        }

        [HttpPut("update-coupon/{id}")]
        public async Task<IActionResult> UpdateCoupon(int id, UpdateCouponDto model)
        {
            var coupon = await _context.Coupons.FindAsync(id);

            if (coupon == null)
                return NotFound(new { message = "Coupon not found" });

            coupon.Code = model.Code;
            coupon.DiscountPercentage = model.DiscountPercentage;
            coupon.ExpiryDate = model.ExpiryDate;
            coupon.IsActive = model.IsActive;

            await _context.SaveChangesAsync();

            return Ok(new { message = "Coupon updated successfully" });
        }

        [HttpDelete("{id}")]
public async Task<IActionResult> DeleteCoupon(int id)
{
    var coupon = await _context.Coupons.FindAsync(id);

    if (coupon == null)
        return NotFound(new { message = "Coupon not found" });

    _context.Coupons.Remove(coupon);
    await _context.SaveChangesAsync();

    return Ok(new { message = "Coupon deleted successfully" });
}




        [HttpPost("create")]
        public async Task<IActionResult> CreateCoupon([FromBody] Coupon model)
        {
            if (string.IsNullOrWhiteSpace(model.Code))
                return BadRequest(new { message = "Coupon code is required" });

      
            var exists = await _context.Coupons
                .AnyAsync(c => c.Code.ToUpper() == model.Code.ToUpper());

            if (exists)
                return BadRequest(new { message = "Coupon code already exists" });

            var coupon = new Coupon
            {
                Code = model.Code.Trim().ToUpper(),
                DiscountPercentage = model.DiscountPercentage,
                ExpiryDate = model.ExpiryDate,
                IsActive = model.IsActive
            };

            _context.Coupons.Add(coupon);
            await _context.SaveChangesAsync();

            return Ok(new
            {
                message = "Coupon created successfully",
                couponId = coupon.Id
            });
        }




    }


    
}
