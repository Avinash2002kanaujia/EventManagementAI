using EventManagement.Domain.Common;

namespace EventManagement.Domain.Entities;

public class Booking : BaseEntity
{
    public Guid UserId { get; set; }

    public User User { get; set; } = null!;



    public Guid EventId { get; set; }

    public Event Event { get; set; } = null!;



    public int Quantity { get; set; }



    public DateTime BookingDate { get; set; }


    public string Status { get; set; } = "Confirmed";


    public Guid? TicketId { get; set; }

    public Ticket? Ticket { get; set; }
}
