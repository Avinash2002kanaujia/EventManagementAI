namespace EventManagement.Application.DTOs;

public class UpdateEventRequest
{
    public string? Title { get; set; }

    public string? Description { get; set; }

    public DateTime StartDate { get; set; }

    public DateTime EndDate { get; set; }

    public Guid VenueId { get; set; }

    public int Capacity { get; set; }
}