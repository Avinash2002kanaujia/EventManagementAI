namespace EventManagement.Application.DTOs;

public class AdminBookingResponse
{
    public Guid BookingId { get; set; }
    public string CustomerName { get; set; } = string.Empty;
    public string CustomerEmail { get; set; } = string.Empty;
    public string EventTitle { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public DateTime BookedAt { get; set; }
    public decimal Amount { get; set; }
    public string PaymentStatus { get; set; } = "Pending";
}
