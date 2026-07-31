using EventManagement.Application.DTOs;

namespace EventManagement.Application.Interfaces;

public interface ITicketService
{
    Task<TicketResponse> CreateAsync(CreateTicketRequest request);

    Task<List<TicketResponse>> GetAllAsync();

    Task<TicketResponse?> GetByIdAsync(Guid id);

    Task<List<TicketResponse>> GetMyTicketsAsync(Guid userId);

    Task<TicketResponse?> GetByBookingIdAsync(Guid bookingId);

    Task<TicketResponse?> UpdateAsync(Guid id, UpdateTicketRequest request);

    Task<bool> DeleteAsync(Guid id);
}