using EventManagement.Domain.Common;

namespace EventManagement.Domain.Entities;

public class Event : BaseEntity
{
    public string Title { get; set; } = string.Empty;

    public string Description { get; set; } = string.Empty;

    public DateTime StartDate { get; set; }

    public DateTime EndDate { get; set; }

    public int Capacity { get; set; }

    public Guid VenueId { get; set; }

    public Venue? Venue { get; set; }

    public Guid OrganizerId { get; set; }

    public User? Organizer { get; set; }

    // Users who booked this event
   public ICollection<Booking> Bookings { get; set; } = new List<Booking>();

    // Tickets generated for this event
    public ICollection<Ticket> Tickets { get; set; } = new List<Ticket>();
}