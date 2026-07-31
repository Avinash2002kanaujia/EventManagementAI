using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using EventManagement.Infrastructure.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace EventManagement.API.Controllers;


[ApiController]
[Route("api/[controller]")]
public class TicketController : ControllerBase
{

    private readonly ITicketService _ticketService;
    private readonly TicketPdfService _pdfService;


    public TicketController(
        ITicketService ticketService,
        TicketPdfService pdfService)
    {
        _ticketService = ticketService;
        _pdfService = pdfService;
    }



    // CREATE TICKET
    [Authorize(Roles = "Admin")]
    [HttpPost]
    public async Task<IActionResult> Create(
        CreateTicketRequest request)
    {
        var ticket = await _ticketService
            .CreateAsync(request);

        return Ok(ticket);
    }




    // GET ALL TICKETS
    [HttpGet]
    public async Task<IActionResult> GetAll()
    {
        var tickets = await _ticketService
            .GetAllAsync();

        return Ok(tickets);
    }





    // GET TICKET BY ID
    [HttpGet("{id}")]
public async Task<IActionResult> GetById(Guid id)
{
    var ticket = await _ticketService.GetByIdAsync(id);


    if(ticket == null)
        return NotFound();


    return Ok(ticket);
}





    // GET MY TICKETS
    [Authorize]
    [HttpGet("my-tickets")]
    public async Task<IActionResult> GetMyTickets()
    {

        var userId = User
            .FindFirst("UserId")?
            .Value;


        if(string.IsNullOrEmpty(userId))
            return Unauthorized();



        var tickets = await _ticketService
            .GetMyTicketsAsync(
                Guid.Parse(userId)
            );


        return Ok(tickets);
    }







    // DOWNLOAD PDF TICKET
[Authorize]
[HttpGet("download/{bookingId}")]
public async Task<IActionResult> DownloadPdf(Guid bookingId)
{
    Console.WriteLine("BOOKING ID:");
    Console.WriteLine(bookingId);


    var ticket = await _ticketService
        .GetByBookingIdAsync(bookingId);



    if(ticket == null)
    {
        Console.WriteLine("TICKET NOT FOUND");
        return NotFound();
    }



    var pdf = _pdfService.GenerateTicket(
        ticket.EventName ?? "EventHub Event",
        ticket.VenueName ?? "Main Hall",
        ticket.EventDate,
        ticket.BookingId,
        Convert.ToDouble(ticket.AmountPaid),
        ticket.PaymentStatus ?? "Paid",
        ticket.QRCodePath ?? ""
    );



    return File(
        pdf,
        "application/pdf",
        "EventHub_Ticket.pdf"
    );
}





    // UPDATE TICKET
    [Authorize(Roles = "Admin")]
    [HttpPut("{id}")]
    public async Task<IActionResult> Update(
        Guid id,
        UpdateTicketRequest request)
    {

        var ticket = await _ticketService
            .UpdateAsync(id, request);



        if(ticket == null)
            return NotFound();



        return Ok(ticket);
    }







    // DELETE TICKET
    [Authorize(Roles = "Admin")]
    [HttpDelete("{id}")]
    public async Task<IActionResult> Delete(Guid id)
    {

        var deleted = await _ticketService
            .DeleteAsync(id);



        if(!deleted)
            return NotFound();



        return NoContent();
    }

}
