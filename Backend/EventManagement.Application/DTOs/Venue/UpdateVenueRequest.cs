namespace EventManagement.Application.DTOs;

public class UpdateVenueRequest
{
    public string Name { get; set; } = string.Empty;

    public string Address { get; set; } = string.Empty;

    public string City { get; set; } = string.Empty;

    public int Capacity { get; set; }
}