using EventManagement.Application.DTOs;

namespace EventManagement.Application.Interfaces;

public interface IEventService
{
    Task<EventResponse> CreateAsync(CreateEventRequest request, Guid organizerId);

    Task<List<EventResponse>> GetAllAsync();

    Task<EventResponse?> GetByIdAsync(Guid id);

    Task<EventResponse?> UpdateAsync(Guid id, UpdateEventRequest request);

    Task<bool> DeleteAsync(Guid id);
}