using EventManagement.Domain.Common;

namespace EventManagement.Domain.Entities;

public class Ticket : BaseEntity
{
    public Guid EventId { get; set; }

    public Event? Event { get; set; }

    public string Category { get; set; } = string.Empty;

    public decimal Price { get; set; }

    public int Quantity { get; set; }

    public int AvailableQuantity { get; set; }

    public ICollection<Booking> Bookings { get; set; } = new List<Booking>();
}