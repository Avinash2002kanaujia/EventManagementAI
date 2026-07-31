namespace EventManagement.Application.DTOs;

public class AdminDashboardResponse
{
    public int TotalUsers { get; set; }

    public int TotalEvents { get; set; }

    public int TotalBookings { get; set; }

    public decimal TotalRevenue { get; set; }
}