using EventManagement.Application.DTOs;
using EventManagement.Application.Interfaces;
using Stripe;

namespace EventManagement.Infrastructure.Services;

public class StripePaymentService : IStripePaymentService
{
    public async Task<StripePaymentIntentResponse> CreatePaymentIntentAsync(
        decimal amount,
        string currency = "inr")
    {
        var options = new PaymentIntentCreateOptions
        {
            Amount = (long)(amount * 100),
            Currency = currency,
            AutomaticPaymentMethods =
                new PaymentIntentAutomaticPaymentMethodsOptions
                {
                    Enabled = true
                }
        };

        var service = new PaymentIntentService();

        var paymentIntent = await service.CreateAsync(options);

        return new StripePaymentIntentResponse
        {
            ClientSecret = paymentIntent.ClientSecret!,
            PaymentIntentId = paymentIntent.Id
        };
    }
}