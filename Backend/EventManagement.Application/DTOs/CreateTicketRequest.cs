namespace EventManagement.Application.DTOs;

public class CreateTicketRequest
{
    public Guid EventId { get; set; }

    public string Category { get; set; } = "";

    public decimal Price { get; set; }

    public int Quantity { get; set; }
}