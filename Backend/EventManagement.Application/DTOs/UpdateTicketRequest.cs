namespace EventManagement.Application.DTOs;

public class UpdateTicketRequest
{
    public string Category { get; set; } = "";

    public decimal Price { get; set; }

    public int Quantity { get; set; }

    public int AvailableQuantity { get; set; }
}