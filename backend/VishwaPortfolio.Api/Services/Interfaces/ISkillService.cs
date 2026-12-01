using VishwaPortfolio.Api.DTOs;

namespace VishwaPortfolio.Api.Services.Interfaces;

public interface ISkillService
{
    Task<IReadOnlyList<SkillDto>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<SkillCategoryDto>> GetGroupedAsync(CancellationToken cancellationToken = default);
}
