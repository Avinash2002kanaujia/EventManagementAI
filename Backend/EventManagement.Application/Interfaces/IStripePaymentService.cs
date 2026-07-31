using EventManagement.Application.DTOs;

namespace EventManagement.Application.Interfaces;

public interface IStripePaymentService
{
    Task<StripePaymentIntentResponse> CreatePaymentIntentAsync(
        decimal amount,
        string currency = "inr");
}