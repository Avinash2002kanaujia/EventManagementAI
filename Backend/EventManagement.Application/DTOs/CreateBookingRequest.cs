namespace EventManagement.Application.DTOs;

public class CreateBookingRequest
{
    public Guid EventId { get; set; }
    public Guid TicketId {get;set;}

    public int Quantity { get; set; } = 1;
}