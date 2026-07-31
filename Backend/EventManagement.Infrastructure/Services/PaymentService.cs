using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using EventManagement.Domain.Entities;
using EventManagement.Persistence.Context;
using Microsoft.EntityFrameworkCore;

namespace EventManagement.Infrastructure.Services;

public class PaymentService : IPaymentService
{
    private readonly ApplicationDbContext _context;
    private readonly IQRCodeService _qrCodeService;


    public PaymentService(
        ApplicationDbContext context,
        IQRCodeService qrCodeService)
    {
        _context = context;
        _qrCodeService = qrCodeService;
    }



    // CREATE PAYMENT
    public async Task<PaymentResponse> CreateAsync(
        CreatePaymentRequest request)
    {

        var booking = await _context.Bookings
            .Include(x => x.Ticket)
            .FirstOrDefaultAsync(x => x.Id == request.BookingId);


        if (booking == null)
            throw new Exception("Booking not found.");

        if (booking.Ticket == null)
        {
            // Older bookings created before ticket selection was introduced can
            // still be paid using the first available ticket for their event.
            booking.Ticket = await _context.Tickets
                .FirstOrDefaultAsync(ticket =>
                    ticket.EventId == booking.EventId && ticket.AvailableQuantity > 0);

            if (booking.Ticket == null)
                throw new Exception("No ticket is available for this booking.");

            booking.TicketId = booking.Ticket.Id;
        }

        var amount = booking.Ticket.Price * booking.Quantity;

        if (amount <= 0)
            throw new Exception("Booking has an invalid payment amount.");



        var payment = new Payment
        {
            BookingId = request.BookingId,
            Amount = amount,
            Currency = request.Currency,
            Status = "Pending",
            PaymentIntentId = request.PaymentIntentId
        };


        _context.Payments.Add(payment);

        await _context.SaveChangesAsync();



        return new PaymentResponse
        {
            Id = payment.Id,
            BookingId = payment.BookingId,
            Amount = payment.Amount,
            Currency = payment.Currency,
            Status = payment.Status,
            PaymentIntentId = payment.PaymentIntentId,
            QRCodePath = payment.QRCodePath
        };

    }




    // GET ALL PAYMENTS

    public async Task<List<PaymentResponse>> GetAllAsync()
    {

        return await _context.Payments

            .Select(p => new PaymentResponse
            {

                Id = p.Id,
                BookingId = p.BookingId,
                Amount = p.Amount,
                Currency = p.Currency,
                Status = p.Status,
                PaymentIntentId = p.PaymentIntentId,
                QRCodePath = p.QRCodePath

            })

            .ToListAsync();

    }





    // GET PAYMENT BY ID

    public async Task<PaymentResponse?> GetByIdAsync(Guid id)
    {

        var payment = await _context.Payments
            .FindAsync(id);


        if (payment == null)
            return null;



        return new PaymentResponse
        {
            Id = payment.Id,
            BookingId = payment.BookingId,
            Amount = payment.Amount,
            Currency = payment.Currency,
            Status = payment.Status,
            PaymentIntentId = payment.PaymentIntentId,
            QRCodePath = payment.QRCodePath
        };

    }





    // CONFIRM PAYMENT

    public async Task<PaymentResponse?> ConfirmAsync(Guid id)
    {

        var payment = await _context.Payments
            .FindAsync(id);



        if (payment == null)
            return null;



        payment.Status = "Paid";

        payment.PaidAt = DateTime.UtcNow;



        // ===========================
        // Generate QR Code
        // ===========================


        var qrData =
            $"PaymentId:{payment.Id}|BookingId:{payment.BookingId}|Amount:{payment.Amount}";



        var fileName =
            $"{Guid.NewGuid()}.png";



        var folderPath = Path.Combine(
            Directory.GetCurrentDirectory(),
            "wwwroot",
            "qrcodes"
        );



        if (!Directory.Exists(folderPath))
        {
            Directory.CreateDirectory(folderPath);
        }



        await _qrCodeService.SaveQRCodeAsync(
            qrData,
            folderPath,
            fileName
        );
        Console.WriteLine("========== QR DEBUG ==========");
Console.WriteLine($"Folder: {folderPath}");
Console.WriteLine($"File: {fileName}");
Console.WriteLine($"QR Path: /qrcodes/{fileName}");
Console.WriteLine("==============================");



        payment.QRCodePath =
            $"/qrcodes/{fileName}";



        await _context.SaveChangesAsync();




        return new PaymentResponse
        {
            Id = payment.Id,
            BookingId = payment.BookingId,
            Amount = payment.Amount,
            Currency = payment.Currency,
            Status = payment.Status,
            PaymentIntentId = payment.PaymentIntentId,
            QRCodePath = payment.QRCodePath
        };


    }

}
