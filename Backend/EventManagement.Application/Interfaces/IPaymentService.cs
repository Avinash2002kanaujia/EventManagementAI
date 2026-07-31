using EventManagement.Application.DTOs;

namespace EventManagement.Application.Interfaces;

public interface IPaymentService
{
    Task<PaymentResponse> CreateAsync(CreatePaymentRequest request);

    Task<List<PaymentResponse>> GetAllAsync();

    Task<PaymentResponse?> GetByIdAsync(Guid id);

    Task<PaymentResponse?> ConfirmAsync(Guid id);
}