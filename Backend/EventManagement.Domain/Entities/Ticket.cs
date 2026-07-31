using EventManagement.Domain.Common;

namespace EventManagement.Domain.Entities;

public class Ticket : BaseEntity
{
    // Event to which this ticket belongs
    public Guid EventId { get; set; }

    public Event? Event { get; set; }

    // Ticket category
    // Example: General, VIP, Premium
    public string Category { get; set; } = string.Empty;

    // Price per ticket
    public decimal Price { get; set; }

    // Total tickets created
    public int Quantity { get; set; }

    // Remaining tickets available
    public int AvailableQuantity { get; set; }

    // Unique ticket code (used later for QR Code)
    public string TicketCode { get; set; } = Guid.NewGuid().ToString();

    // Bookings made for this ticket
    // public ICollection<Booking> Bookings { get; set; } = new List<Booking>();
}