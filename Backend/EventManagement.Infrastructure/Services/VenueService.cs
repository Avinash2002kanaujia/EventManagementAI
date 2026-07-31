using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using EventManagement.Domain.Entities;
using EventManagement.Persistence.Context;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.Infrastructure.Services;

public class VenueService : IVenueService
{
    private readonly ApplicationDbContext _context;

    public VenueService(ApplicationDbContext context)
    {
        _context = context;
    }

    public async Task<VenueResponse> CreateAsync(CreateVenueRequest request)
    {
        var venue = new Venue
        {
            Name = request.Name,
            Address = request.Address,
            City = request.City,
            Capacity = request.Capacity
        };

        _context.Venues.Add(venue);
        await _context.SaveChangesAsync();

        return new VenueResponse
        {
            Id = venue.Id,
            Name = venue.Name,
            Address = venue.Address,
            City = venue.City,
            Capacity = venue.Capacity
        };
    }

    public async Task<List<VenueResponse>> GetAllAsync()
    {
        return await _context.Venues
            .Select(v => new VenueResponse
            {
                Id = v.Id,
                Name = v.Name,
                Address = v.Address,
                City = v.City,
                Capacity = v.Capacity
            })
            .ToListAsync();
    }

    public async Task<VenueResponse?> GetByIdAsync(Guid id)
    {
        var venue = await _context.Venues.FindAsync(id);

        if (venue == null)
            return null;

        return new VenueResponse
        {
            Id = venue.Id,
            Name = venue.Name,
            Address = venue.Address,
            City = venue.City,
            Capacity = venue.Capacity
        };
    }

    public async Task<VenueResponse?> UpdateAsync(Guid id, UpdateVenueRequest request)
    {
        var venue = await _context.Venues.FindAsync(id);

        if (venue == null)
            return null;

        venue.Name = request.Name;
        venue.Address = request.Address;
        venue.City = request.City;
        venue.Capacity = request.Capacity;

        await _context.SaveChangesAsync();

        return new VenueResponse
        {
            Id = venue.Id,
            Name = venue.Name,
            Address = venue.Address,
            City = venue.City,
            Capacity = venue.Capacity
        };
    }

    public async Task<bool> DeleteAsync(Guid id)
    {
        var venue = await _context.Venues.FindAsync(id);

        if (venue == null)
            return false;

        _context.Venues.Remove(venue);

        await _context.SaveChangesAsync();

        return true;
    }
}