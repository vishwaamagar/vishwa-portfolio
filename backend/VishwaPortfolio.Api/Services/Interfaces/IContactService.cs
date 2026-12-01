using VishwaPortfolio.Api.DTOs;

namespace VishwaPortfolio.Api.Services.Interfaces;

public interface IContactService
{
    Task<(bool Success, string Message, int? Id)> SubmitAsync(
        ContactMessageCreateDto dto,
        CancellationToken cancellationToken = default);
}
