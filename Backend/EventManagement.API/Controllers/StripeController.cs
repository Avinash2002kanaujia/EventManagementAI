using EventManagement.Application.Interfaces;
using EventManagement.Persistence.Context;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Stripe;

namespace EventManagement.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class StripeController : ControllerBase
{
    private readonly IStripePaymentService _stripePaymentService;
    private readonly IConfiguration _configuration;
    private readonly ApplicationDbContext _context;
    private readonly IQRCodeService _qrCodeService;
    private readonly IWebHostEnvironment _environment;

    public StripeController(
        IStripePaymentService stripePaymentService,
        IConfiguration configuration,
        ApplicationDbContext context,
        IQRCodeService qrCodeService,
        IWebHostEnvironment environment)
    {
        _stripePaymentService = stripePaymentService;
        _configuration = configuration;
        _context = context;
        _qrCodeService = qrCodeService;
        _environment = environment;
    }

    // =========================================
    // CREATE PAYMENT INTENT
    // =========================================
    [AllowAnonymous]
    [HttpPost("create-payment-intent")]
    public async Task<IActionResult> CreatePaymentIntent(decimal amount)
    {
        var paymentIntent =
            await _stripePaymentService.CreatePaymentIntentAsync(amount);

        return Ok(paymentIntent);
    }

    // =========================================
    // STRIPE WEBHOOK
    // =========================================
    [AllowAnonymous]
    [HttpPost("webhook")]
    public async Task<IActionResult> Webhook()
    {
        var json = await new StreamReader(Request.Body).ReadToEndAsync();

        try
        {
            var stripeEvent = EventUtility.ConstructEvent(
                json,
                Request.Headers["Stripe-Signature"],
                _configuration["Stripe:WebhookSecret"],
                tolerance: 300,
                throwOnApiVersionMismatch: false);

            if (stripeEvent.Type == "payment_intent.succeeded")
            {
                var paymentIntent = stripeEvent.Data.Object as PaymentIntent;

                Console.WriteLine("====================================");
                Console.WriteLine($"Stripe PaymentIntent: {paymentIntent?.Id}");
                Console.WriteLine("====================================");

                var payment = await _context.Payments
                    .FirstOrDefaultAsync(p =>
                        p.PaymentIntentId == paymentIntent!.Id);

                if (payment == null)
                {
                    Console.WriteLine("❌ Payment NOT FOUND in database.");
                    return Ok();
                }

                Console.WriteLine($"✅ Payment Found: {payment.Id}");
                if (payment.Status == "Paid")
    {
        Console.WriteLine("⚠️ Payment already processed. Skipping...");
        return Ok();
    }

                // ---------------------------------
                // Update payment first
                // ---------------------------------
                payment.Status = "Paid";
                payment.PaidAt = DateTime.UtcNow;

                await _context.SaveChangesAsync();

                Console.WriteLine("✅ Payment status updated.");

                // ---------------------------------
                // Generate QR
                // ---------------------------------
                try
                {
                    Console.WriteLine("========== QR DEBUG ==========");

                    Console.WriteLine($"WebRootPath    : {_environment.WebRootPath}");
                    Console.WriteLine($"ContentRootPath: {_environment.ContentRootPath}");

                    var root = _environment.WebRootPath ??
                               Path.Combine(_environment.ContentRootPath, "wwwroot");

                    Console.WriteLine($"Root: {root}");

                    var qrFolder = Path.Combine(root, "qrcodes");

                    Console.WriteLine($"QR Folder: {qrFolder}");

                    Directory.CreateDirectory(qrFolder);

                    var fileName = $"{payment.Id}.png";

                    Console.WriteLine($"File Name: {fileName}");

                    var fullPath = await _qrCodeService.SaveQRCodeAsync(
                        payment.BookingId.ToString(),
                        qrFolder,
                        fileName);

                    Console.WriteLine($"QR Saved At: {fullPath}");

                    Console.WriteLine($"Exists: {System.IO.File.Exists(fullPath)}");

                    payment.QRCodePath = $"/qrcodes/{fileName}";

                    await _context.SaveChangesAsync();

                    Console.WriteLine($"✅ QR Path Saved: {payment.QRCodePath}");
                }
                catch (Exception ex)
                {
                    Console.WriteLine("========== QR ERROR ==========");
                    Console.WriteLine(ex);
                }
            }

            if (stripeEvent.Type == "payment_intent.payment_failed")
            {
                var paymentIntent = stripeEvent.Data.Object as PaymentIntent;

                Console.WriteLine($"❌ Failed PaymentIntent: {paymentIntent?.Id}");

                var payment = await _context.Payments
                    .FirstOrDefaultAsync(p =>
                        p.PaymentIntentId == paymentIntent!.Id);

                if (payment != null)
                {
                    payment.Status = "Failed";
                    await _context.SaveChangesAsync();

                    Console.WriteLine($"❌ Payment {payment.Id} updated to FAILED.");
                }
            }

            return Ok();
        }
        catch (Exception ex)
        {
            Console.WriteLine("====================================");
            Console.WriteLine("WEBHOOK ERROR");
            Console.WriteLine(ex);
            Console.WriteLine("====================================");

            return BadRequest(ex.Message);
        }
    }
}