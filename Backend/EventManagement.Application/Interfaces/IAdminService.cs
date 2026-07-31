using EventManagement.Application.DTOs;

namespace EventManagement.Application.Interfaces;

public interface IAdminService
{
    Task<AdminDashboardResponse> GetDashboardAsync();

    Task<List<AdminBookingResponse>> GetBookingsAsync();
}
