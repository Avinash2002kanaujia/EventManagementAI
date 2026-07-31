using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using EventManagement.Domain.Entities;
using EventManagement.Persistence.Context;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.Infrastructure.Services;

public class EventService : IEventService
{
    private readonly ApplicationDbContext _context;

    public EventService(ApplicationDbContext context)
    {
        _context = context;
    }

    // CREATE EVENT
    public async Task<EventResponse> CreateAsync(CreateEventRequest request, Guid organizerId)
    {
        var venue = await _context.Venues
            .FirstOrDefaultAsync(v => v.Id == request.VenueId);

        if (venue == null)
            throw new Exception("Venue not found.");

        var ev = new Event
        {
            Title = request.Title,
            Description = request.Description,

            StartDate = DateTime.SpecifyKind(request.StartDate, DateTimeKind.Utc),
            EndDate = DateTime.SpecifyKind(request.EndDate, DateTimeKind.Utc),

            Capacity = request.Capacity,
            VenueId = request.VenueId,
            OrganizerId = organizerId
        };

        _context.Events.Add(ev);

        await _context.SaveChangesAsync();

        return new EventResponse
        {
            Id = ev.Id,
            Title = ev.Title,
            Description = ev.Description,
            StartDate = ev.StartDate,
            EndDate = ev.EndDate,
            Capacity = ev.Capacity,
            VenueId = ev.VenueId,
            OrganizerId = ev.OrganizerId
        };
    }

    // GET ALL EVENTS
    public async Task<List<EventResponse>> GetAllAsync()
    {
        return await _context.Events
            .Select(e => new EventResponse
            {
                Id = e.Id,
                Title = e.Title,
                Description = e.Description,
                StartDate = e.StartDate,
                EndDate = e.EndDate,
                Capacity = e.Capacity,
                VenueId = e.VenueId,
                OrganizerId = e.OrganizerId
            })
            .ToListAsync();
    }

    // GET EVENT BY ID
    public async Task<EventResponse?> GetByIdAsync(Guid id)
    {
        var e = await _context.Events
            .FirstOrDefaultAsync(x => x.Id == id);

        if (e == null)
            return null;

        return new EventResponse
        {
            Id = e.Id,
            Title = e.Title,
            Description = e.Description,
            StartDate = e.StartDate,
            EndDate = e.EndDate,
            Capacity = e.Capacity,
            VenueId = e.VenueId,
            OrganizerId = e.OrganizerId
        };
    }

    // UPDATE EVENT
    public async Task<EventResponse?> UpdateAsync(Guid id, UpdateEventRequest request)
    {
        var e = await _context.Events
            .FirstOrDefaultAsync(x => x.Id == id);

        if (e == null)
            return null;

        e.Title = request.Title ?? e.Title;
        e.Description = request.Description ?? e.Description;

        e.StartDate = DateTime.SpecifyKind(request.StartDate, DateTimeKind.Utc);
        e.EndDate = DateTime.SpecifyKind(request.EndDate, DateTimeKind.Utc);

        e.Capacity = request.Capacity;
        e.VenueId = request.VenueId;

        await _context.SaveChangesAsync();

        return new EventResponse
        {
            Id = e.Id,
            Title = e.Title,
            Description = e.Description,
            StartDate = e.StartDate,
            EndDate = e.EndDate,
            Capacity = e.Capacity,
            VenueId = e.VenueId,
            OrganizerId = e.OrganizerId
        };
    }

    // DELETE EVENT
    public async Task<bool> DeleteAsync(Guid id)
    {
        var e = await _context.Events
            .FirstOrDefaultAsync(x => x.Id == id);

        if (e == null)
            return false;

        _context.Events.Remove(e);

        await _context.SaveChangesAsync();

        return true;
    }
}
