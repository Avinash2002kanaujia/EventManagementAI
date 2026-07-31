using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using EventManagement.Domain.Entities;
using EventManagement.Persistence.Context;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.Infrastructure.Services;

public class TicketService : ITicketService
{
    private readonly ApplicationDbContext _context;


    public TicketService(ApplicationDbContext context)
    {
        _context = context;
    }



    // CREATE
    public async Task<TicketResponse> CreateAsync(CreateTicketRequest request)
    {
        var ev = await _context.Events
            .FirstOrDefaultAsync(x => x.Id == request.EventId);


        if (ev == null)
            throw new Exception("Event not found.");



        var ticket = new Ticket
        {
            EventId = request.EventId,
            Category = request.Category,
            Price = request.Price,
            Quantity = request.Quantity,
            AvailableQuantity = request.Quantity,
            TicketCode = Guid.NewGuid().ToString()
        };


        _context.Tickets.Add(ticket);

        await _context.SaveChangesAsync();



        return new TicketResponse
        {
            Id = ticket.Id,
            EventId = ticket.EventId,
            Category = ticket.Category,
            Price = ticket.Price,
            Quantity = ticket.Quantity,
            AvailableQuantity = ticket.AvailableQuantity,
            TicketCode = ticket.TicketCode
        };
    }





    // GET ALL
    public async Task<List<TicketResponse>> GetAllAsync()
    {
        return await _context.Tickets
            .Select(t => new TicketResponse
            {
                Id = t.Id,
                EventId = t.EventId,
                Category = t.Category,
                Price = t.Price,
                Quantity = t.Quantity,
                AvailableQuantity = t.AvailableQuantity,
                TicketCode = t.TicketCode
            })
            .ToListAsync();
    }





    // GET BY ID
    public async Task<TicketResponse?> GetByIdAsync(Guid id)
{
    var ticket = await _context.Tickets
        .Include(t => t.Event)
        .ThenInclude(e => e!.Venue)
        .FirstOrDefaultAsync(t => t.Id == id);


    if(ticket == null)
    {
        return null;
    }


    return new TicketResponse
    {
        Id = ticket.Id,

        EventId = ticket.EventId,

        Category = ticket.Category,

        Price = ticket.Price,

        Quantity = ticket.Quantity,

        AvailableQuantity = ticket.AvailableQuantity,

        TicketCode = ticket.TicketCode,

        EventName = ticket.Event?.Title,

        VenueName = ticket.Event?
            .Venue?
            .Name,

        EventDate = ticket.Event?
      .StartDate ?? DateTime.Now,


    

        AmountPaid = ticket.Price,


    };
}






    // MY TICKETS
    public async Task<List<TicketResponse>> GetMyTicketsAsync(Guid userId)
{
    return await _context.Payments
        .Where(p =>
            p.Booking!.UserId == userId &&
            p.Status == "Paid"
        )
        .Select(p => new TicketResponse
        {
            Id = p.Id,

            BookingId = p.BookingId,   // IMPORTANT

            EventName = p.Booking!.Event!.Title,

            VenueName = p.Booking!.Event!.Venue!.Name,

            EventDate = p.Booking!.Event!.StartDate,

            AmountPaid = p.Amount,

            PaymentStatus = p.Status,

            QRCodePath = p.QRCodePath
        })
        .ToListAsync();
}
    
    public async Task<TicketResponse?> GetByBookingIdAsync(Guid bookingId)
{

    var payment = await _context.Payments
        .Include(p => p.Booking)
            .ThenInclude(b => b!.Event)
                .ThenInclude(e => e!.Venue)
        .FirstOrDefaultAsync(p => 
            p.BookingId == bookingId &&
            p.Status == "Paid"
        );


    if(payment == null)
        return null;



    return new TicketResponse
    {
        Id = payment.Booking!.TicketId ?? Guid.Empty,

        EventId = payment.Booking.EventId,

        EventName = payment.Booking.Event!.Title,

        VenueName = payment.Booking.Event.Venue!.Name,

        EventDate = payment.Booking.Event.StartDate,

        BookingId = payment.BookingId,

        AmountPaid = payment.Amount,

        PaymentStatus = payment.Status,

        QRCodePath = payment.QRCodePath
    };
}


// UPDATE
public async Task<TicketResponse?> UpdateAsync(
    Guid id,
    UpdateTicketRequest request)
{
    var ticket = await _context.Tickets
        .FirstOrDefaultAsync(x => x.Id == id);


    if (ticket == null)
        return null;


    ticket.Category = request.Category;
    ticket.Price = request.Price;
    ticket.Quantity = request.Quantity;
    ticket.AvailableQuantity = request.AvailableQuantity;


    await _context.SaveChangesAsync();


    return new TicketResponse
    {
        Id = ticket.Id,
        EventId = ticket.EventId,
        Category = ticket.Category,
        Price = ticket.Price,
        Quantity = ticket.Quantity,
        AvailableQuantity = ticket.AvailableQuantity,
        TicketCode = ticket.TicketCode
    };
}


public async Task<TicketResponse?> GetByPaymentIdAsync(Guid id)
{

    var payment = await _context.Payments
        .Include(p => p.Booking)
            .ThenInclude(b => b!.Event)
                .ThenInclude(e => e!.Venue)
        .FirstOrDefaultAsync(p => p.Id == id);


    if(payment == null)
        return null;



    return new TicketResponse
    {
        Id = payment.Id,

        EventId = payment.Booking!.EventId,

        EventName = payment.Booking.Event!.Title,

        VenueName = payment.Booking.Event.Venue!.Name,

        EventDate = payment.Booking.Event.StartDate,

        BookingId = payment.BookingId,

        AmountPaid = payment.Amount,

        PaymentStatus = payment.Status,

        QRCodePath = payment.QRCodePath
    };

}


// DELETE
public async Task<bool> DeleteAsync(Guid id)
{
    var ticket = await _context.Tickets
        .FirstOrDefaultAsync(x => x.Id == id);


    if (ticket == null)
        return false;


    _context.Tickets.Remove(ticket);

    await _context.SaveChangesAsync();

    return true;
}

}   // <-- ADD THIS LAST BRACKET
