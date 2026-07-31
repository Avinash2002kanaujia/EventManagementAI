using EventManagement.Domain.Common;

namespace EventManagement.Domain.Entities;

public class Payment : BaseEntity
{
    // Booking associated with this payment
    public Guid BookingId { get; set; }

    public Booking? Booking { get; set; }

    // Total amount paid
    public decimal Amount { get; set; }

    // Currency (default INR)
    public string Currency { get; set; } = "INR";

    // Pending, Paid, Failed
    public string Status { get; set; } = "Pending";
   

    // Stripe Payment Intent ID
    public string? PaymentIntentId { get; set; }

    public string? QRCodePath { get; set; }

    // Time of payment
    public DateTime PaidAt { get; set; }
}