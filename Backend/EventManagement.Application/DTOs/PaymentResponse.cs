namespace EventManagement.Application.DTOs;

public class PaymentResponse
{
    public Guid Id { get; set; }

    public Guid BookingId { get; set; }

    public decimal Amount { get; set; }

    public string Currency { get; set; } = string.Empty;

    public string Status { get; set; } = string.Empty;

    public string? PaymentIntentId { get; set; }

    public string? QRCodePath { get; set; }
}