using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MomGarden.API.Data;
using MomGarden.API.DTOs;
using MomGarden.API.Models;

[Route("api/[controller]")]
[ApiController]
public class OrdersController : ControllerBase
{
    private readonly AppDbContext _context;

    public OrdersController(AppDbContext context)
    {
        _context = context;
    }

    [HttpPost("purchase")]
    public async Task<IActionResult> Purchase([FromBody] CheckoutDto model)
    {
        var cartItems = await _context.Carts
            .Include(c => c.Plant)
            .Where(c => c.UserId == model.UserId)
            .ToListAsync();

        if (!cartItems.Any())
            return BadRequest("Cart is empty");

        decimal totalAmount = 0;

        var order = new Order
        {
            UserId = model.UserId,
            FullName = model.FullName,
            Phone = model.Phone,
            Pincode = model.Pincode,
            City = model.City,
            State = model.State,
            StreetAddress = model.StreetAddress,
            PaymentMethod = model.PaymentMethod,
            Status = "Pending",
            OrderItems = new List<OrderItem>()
        };

        foreach (var item in cartItems)
        {
            totalAmount += item.Quantity * item.Plant.Price;

            order.OrderItems.Add(new OrderItem
            {
                PlantId = item.PlantId,
                Quantity = item.Quantity,
                Price = item.Plant.Price
            });
        }

        order.TotalAmount = totalAmount;

        _context.Orders.Add(order);
        _context.Carts.RemoveRange(cartItems);

        await _context.SaveChangesAsync();

        return Ok(new { message = "Order Placed Successfully" });
    }

    



    [HttpGet("user/{userId}")]
    public async Task<IActionResult> GetOrdersByUser(int userId)
    {
        var orders = await _context.Orders
            .Where(o => o.UserId == userId)
            .Include(o => o.OrderItems)
            .OrderByDescending(o => o.CreatedAt)
            .ToListAsync();

        return Ok(orders);
    }
    [HttpPut("update-status/{id}")]
    public async Task<IActionResult> UpdateStatus(int id, UpdateStatusDto dto)
    {
        var order = await _context.Orders.FindAsync(id);

        if (order == null)
            return NotFound();

        order.Status = dto.Status;

        await _context.SaveChangesAsync();

        return Ok(new { message = "Status updated successfully" });
    }

    [HttpGet("all")]
    public async Task<IActionResult> GetAllOrders()
    {
        var orders = await _context.Orders
            .OrderBy(o => o.CreatedAt)
            .ToListAsync();

        return Ok(orders);
    }
}
