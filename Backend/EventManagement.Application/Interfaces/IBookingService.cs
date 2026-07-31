using EventManagement.Application.DTOs;

namespace EventManagement.Application.Interfaces;

public interface IBookingService
{
    Task<BookingResponse> CreateAsync(
        CreateBookingRequest request,
        Guid userId);

    Task<List<BookingResponse>> GetAllAsync();

    Task<List<BookingResponse>> GetByUserIdAsync(Guid userId);

    Task<BookingResponse?> GetByIdAsync(Guid id);

    Task<bool> DeleteAsync(Guid id);
}