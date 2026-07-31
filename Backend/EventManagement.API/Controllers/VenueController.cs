using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;

using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class VenueController : ControllerBase
{
    private readonly IVenueService _venueService;

    public VenueController(IVenueService venueService)
    {
        _venueService = venueService;
    }

    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<IActionResult> Create(CreateVenueRequest request)
    {
        var venue = await _venueService.CreateAsync(request);

        return Ok(venue);
    }

    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var venues = await _venueService.GetAllAsync();

        return Ok(venues);
    }

    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var venue = await _venueService.GetByIdAsync(id);

        if (venue == null)
            return NotFound();

        return Ok(venue);
    }

    [Authorize(Roles = "Admin")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(Guid id, UpdateVenueRequest request)
    {
        var venue = await _venueService.UpdateAsync(id, request);

        if (venue == null)
            return NotFound();

        return Ok(venue);
    }

    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {
        var deleted = await _venueService.DeleteAsync(id);

        if (!deleted)
            return NotFound();

        return NoContent();
    }
}
