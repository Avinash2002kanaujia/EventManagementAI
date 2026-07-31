using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using EventManagement.Domain.Entities;
using EventManagement.Persistence.Context;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.Infrastructure.Services;

public class BookingService : IBookingService
{
    private readonly ApplicationDbContext _context;


    public BookingService(ApplicationDbContext context)
    {
        _context = context;
    }



    public async Task<BookingResponse> CreateAsync(
        CreateBookingRequest request,
        Guid userId)
    {

        var user = await _context.Users
            .FirstOrDefaultAsync(x => x.Id == userId);


        if (user == null)
            throw new Exception("User not found.");



        var ev = await _context.Events
            .FirstOrDefaultAsync(x => x.Id == request.EventId);


        if (ev == null)
            throw new Exception("Event not found.");



        if (request.Quantity <= 0)
            throw new Exception("Quantity must be greater than zero.");

        var ticket = await _context.Tickets
            .FirstOrDefaultAsync(x => x.Id == request.TicketId && x.EventId == request.EventId);

        if (ticket == null)
            throw new Exception("Ticket not found for this event.");

        if (ticket.AvailableQuantity < request.Quantity)
            throw new Exception("Not enough tickets are available.");



        var bookedSeats = await _context.Bookings
            .Where(x => x.EventId == request.EventId)
            .SumAsync(x => x.Quantity);



        if (bookedSeats + request.Quantity > ev.Capacity)
            throw new Exception("Event is full.");



        var booking = new Booking
        {
            UserId = userId,
            EventId = request.EventId,

            // add this if your request contains TicketId
            TicketId = request.TicketId,

            Quantity = request.Quantity,

            CreatedAt = DateTime.UtcNow
        };



        _context.Bookings.Add(booking);
        ticket.AvailableQuantity -= request.Quantity;


        await _context.SaveChangesAsync();



        return new BookingResponse
        {
            Id = booking.Id,

            UserId = booking.UserId,

            EventId = booking.EventId,

            TicketId = booking.TicketId,

            Quantity = booking.Quantity,

            CreatedAt = booking.CreatedAt
        };
    }






    public async Task<List<BookingResponse>> GetAllAsync()
    {
        return await _context.Bookings
            .Select(x => new BookingResponse
            {
                Id = x.Id,

                UserId = x.UserId,

                EventId = x.EventId,

                TicketId = x.TicketId,

                Quantity = x.Quantity,

                CreatedAt = x.CreatedAt

            })
            .ToListAsync();
    }






    public async Task<List<BookingResponse>> GetByUserIdAsync(Guid userId)
    {
        return await _context.Bookings

            .Where(x => x.UserId == userId)

            .Select(x => new BookingResponse
            {
                Id = x.Id,

                UserId = x.UserId,

                EventId = x.EventId,

                TicketId = x.TicketId,

                Quantity = x.Quantity,

                CreatedAt = x.CreatedAt

            })

            .ToListAsync();
    }








    public async Task<BookingResponse?> GetByIdAsync(Guid id)
    {

        var booking = await _context.Bookings
            .FirstOrDefaultAsync(x => x.Id == id);



        if (booking == null)
            return null;



        return new BookingResponse
        {
            Id = booking.Id,

            UserId = booking.UserId,

            EventId = booking.EventId,

            TicketId = booking.TicketId,

            Quantity = booking.Quantity,

            CreatedAt = booking.CreatedAt

        };

    }







    public async Task<bool> DeleteAsync(Guid id)
    {

        var booking = await _context.Bookings
            .FirstOrDefaultAsync(x => x.Id == id);



        if (booking == null)
            return false;



        _context.Bookings.Remove(booking);

        if (booking.TicketId.HasValue)
        {
            var ticket = await _context.Tickets.FindAsync(booking.TicketId.Value);
            if (ticket != null)
                ticket.AvailableQuantity += booking.Quantity;
        }


        await _context.SaveChangesAsync();


        return true;
    }
}
