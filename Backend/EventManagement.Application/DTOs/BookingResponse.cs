namespace EventManagement.Application.DTOs;

public class BookingResponse
{
    public Guid Id { get; set; }

    public Guid EventId { get; set; }

    public Guid UserId { get; set; }

    public int Quantity { get; set; }

    public DateTime CreatedAt {get;set;}

public Guid? TicketId {get;set;}
}
