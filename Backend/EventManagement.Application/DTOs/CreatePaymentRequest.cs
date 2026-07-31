namespace EventManagement.Application.DTOs;

public class CreatePaymentRequest
{
    public Guid BookingId { get; set; }

    public decimal Amount { get; set; }

    public string Currency { get; set; } = "INR";

    public string? PaymentIntentId { get; set; }
}