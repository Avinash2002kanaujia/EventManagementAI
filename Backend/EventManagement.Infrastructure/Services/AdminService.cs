using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using EventManagement.Persistence.Context;
using Microsoft.EntityFrameworkCore;


namespace EventManagement.Infrastructure.Services;


public class AdminService : IAdminService
{
    private readonly ApplicationDbContext _context;


    public AdminService(ApplicationDbContext context)
    {
        _context = context;
    }



    public async Task<AdminDashboardResponse> GetDashboardAsync()
    {

        var users = await _context.Users.CountAsync();

        var events = await _context.Events.CountAsync();

        var bookings = await _context.Bookings.CountAsync();


        var revenue = await _context.Payments
            .Where(x => x.Status == "Paid")
            .SumAsync(x => x.Amount);



        return new AdminDashboardResponse
        {
            TotalUsers = users,

            TotalEvents = events,

            TotalBookings = bookings,

            TotalRevenue = revenue
        };

    }

    public async Task<List<AdminBookingResponse>> GetBookingsAsync()
    {
        return await _context.Bookings
            .OrderByDescending(booking => booking.CreatedAt)
            .Select(booking => new AdminBookingResponse
            {
                BookingId = booking.Id,
                CustomerName = booking.User.FirstName + " " + booking.User.LastName,
                CustomerEmail = booking.User.Email,
                EventTitle = booking.Event.Title,
                Quantity = booking.Quantity,
                BookedAt = booking.CreatedAt,
                Amount = _context.Payments
                    .Where(payment => payment.BookingId == booking.Id)
                    .OrderByDescending(payment => payment.CreatedAt)
                    .Select(payment => (decimal?)payment.Amount)
                    .FirstOrDefault() ?? 0,
                PaymentStatus = _context.Payments
                    .Where(payment => payment.BookingId == booking.Id)
                    .OrderByDescending(payment => payment.CreatedAt)
                    .Select(payment => payment.Status)
                    .FirstOrDefault() ?? "Pending"
            })
            .ToListAsync();
    }
}
