using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class PaymentController : ControllerBase
{
    private readonly IPaymentService _paymentService;

    public PaymentController(IPaymentService paymentService)
    {
        _paymentService = paymentService;
    }

    // CREATE PAYMENT
    [AllowAnonymous]
    [HttpPost]
    public async Task<IActionResult> Create(CreatePaymentRequest request)
    {
        var payment = await _paymentService.CreateAsync(request);
        return Ok(payment);
    }

    // GET ALL PAYMENTS (Admin)
    [Authorize]
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var payments = await _paymentService.GetAllAsync();
        return Ok(payments);
    }

    // GET PAYMENT BY ID
    [Authorize]
    [HttpGet("{id}")]
    public async Task<IActionResult> GetById(Guid id)
    {
        var payment = await _paymentService.GetByIdAsync(id);

        if (payment == null)
            return NotFound();

        return Ok(payment);
    }

    // CONFIRM PAYMENT
    [Authorize]
    [HttpPut("{id}/confirm")]
    public async Task<IActionResult> Confirm(Guid id)
    {
        var payment = await _paymentService.ConfirmAsync(id);

        if (payment == null)
            return NotFound();

        return Ok(payment);
    }
}