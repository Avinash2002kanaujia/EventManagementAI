using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BookingController : ControllerBase
{
    private readonly IBookingService _bookingService;

    public BookingController(IBookingService bookingService)
    {
        _bookingService = bookingService;
    }

    // ==========================
    // CREATE BOOKING
    // ==========================
    [Authorize]
    [HttpPost]
    public async Task<IActionResult> Create(CreateBookingRequest request)
    {
        var userId = User.FindFirst("UserId")?.Value;

        if (string.IsNullOrEmpty(userId))
            return Unauthorized();

        var booking = await _bookingService.CreateAsync(
            request,
            Guid.Parse(userId));

        return Ok(booking);
    }

    // ==========================
    // GET ALL BOOKINGS (Admin)
    // ==========================
    [Authorize]
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var bookings = await _bookingService.GetAllAsync();

        return Ok(bookings);
    }

    // ==========================
    // GET MY BOOKINGS
    // ==========================
    [Authorize]
    [HttpGet("my-bookings")]
    public async Task<IActionResult> GetMyBookings()
    {
        var userId = User.FindFirst("UserId")?.Value;

        if (string.IsNullOrEmpty(userId))
            return Unauthorized();

        var bookings = await _bookingService.GetByUserIdAsync(
            Guid.Parse(userId));

        return Ok(bookings);
    }

    // ==========================
    // GET BOOKING BY ID
    // ==========================
    [Authorize]
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var booking = await _bookingService.GetByIdAsync(id);

        if (booking == null)
            return NotFound();

        return Ok(booking);
    }

    // ==========================
    // DELETE BOOKING
    // ==========================
    [Authorize]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var deleted = await _bookingService.DeleteAsync(id);

        if (!deleted)
            return NotFound();

        return NoContent();
    }
}