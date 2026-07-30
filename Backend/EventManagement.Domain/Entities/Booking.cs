using EventManagement.Domain.Common;

namespace EventManagement.Domain.Entities;

public class Booking : BaseEntity
{
    public Guid UserId { get; set; }

    public User? User { get; set; }

    public Guid TicketId { get; set; }

    public Ticket? Ticket { get; set; }

    public int Quantity { get; set; }

    public DateTime BookingDate { get; set; } = DateTime.UtcNow;

    public string Status { get; set; } = "Pending";
}