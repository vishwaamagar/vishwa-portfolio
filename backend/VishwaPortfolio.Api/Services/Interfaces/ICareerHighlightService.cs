using VishwaPortfolio.Api.DTOs;

namespace VishwaPortfolio.Api.Services.Interfaces;

public interface ICareerHighlightService
{
    Task<IReadOnlyList<CareerHighlightDto>> GetAllAsync(CancellationToken cancellationToken = default);
}
