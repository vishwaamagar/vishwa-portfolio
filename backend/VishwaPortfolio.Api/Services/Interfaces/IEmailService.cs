using VishwaPortfolio.Api.Models;

namespace VishwaPortfolio.Api.Services.Interfaces;

public interface IEmailService
{
    Task<bool> SendContactNotificationAsync(ContactMessage message, CancellationToken cancellationToken = default);
}
