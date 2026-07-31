using EventManagement.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;


namespace EventManagement.API.Controllers;


[ApiController]
[Route("api/[controller]")]
[Authorize(Roles = "Admin")]
public class AdminController : ControllerBase
{

    private readonly IAdminService _adminService;


    public AdminController(IAdminService adminService)
    {
        _adminService = adminService;
    }



    [HttpGet("dashboard")]
    public async Task<IActionResult> Dashboard()
    {

        var data = await _adminService.GetDashboardAsync();

        return Ok(data);

    }

    [HttpGet("bookings")]
    public async Task<IActionResult> Bookings()
    {
        return Ok(await _adminService.GetBookingsAsync());
    }

}
