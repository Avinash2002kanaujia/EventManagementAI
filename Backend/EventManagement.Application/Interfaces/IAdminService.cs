using EventManagement.Application.DTOs;

namespace EventManagement.Application.Interfaces;

public interface IAdminService
{
    Task<AdminDashboardResponse> GetDashboardAsync();
}