namespace EventManagement.Application.DTOs;

public class TicketResponse
{
    public Guid Id { get; set; }

    public Guid EventId { get; set; }

    public string Category { get; set; } = string.Empty;

    public decimal Price { get; set; }

    public int Quantity { get; set; }

    public int AvailableQuantity { get; set; }

    public string TicketCode { get; set; } = string.Empty;

    public Guid TicketId { get; set; }


    // My Tickets Details

    public string? EventName { get; set; }

    public Guid BookingId { get; set; }

    public decimal AmountPaid { get; set; }

    public string PaymentStatus { get; set; } = string.Empty;

    public string? QRCodePath { get; set; }
    public DateTime EventDate { get; set; }

public string? VenueName { get; set; }
}