using EventManagement.Application.DTOs;

namespace EventManagement.Application.Interfaces;

public interface IVenueService
{
    Task<VenueResponse> CreateAsync(CreateVenueRequest request);

    Task<List<VenueResponse>> GetAllAsync();

    Task<VenueResponse?> GetByIdAsync(Guid id);

    Task<VenueResponse?> UpdateAsync(Guid id, UpdateVenueRequest request);

    Task<bool> DeleteAsync(Guid id);
}