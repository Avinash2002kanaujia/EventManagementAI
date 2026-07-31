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
}