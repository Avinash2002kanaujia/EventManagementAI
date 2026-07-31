using EventManagement.Application.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace EventManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class QRController : ControllerBase
{
    private readonly IQRCodeService _qrCodeService;

    public QRController(IQRCodeService qrCodeService)
    {
        _qrCodeService = qrCodeService;
    }

    [HttpGet]
    public IActionResult Generate([FromQuery] string text)
    {
        var bytes = _qrCodeService.GenerateQRCode(text);
        return File(bytes, "image/png");
    }
}