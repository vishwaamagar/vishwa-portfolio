using Microsoft.AspNetCore.Mvc;
using VishwaPortfolio.Api.DTOs;
using VishwaPortfolio.Api.Services.Interfaces;

namespace VishwaPortfolio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class SkillsController(ISkillService skillService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(ApiResponseDto<IReadOnlyList<SkillDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponseDto<IReadOnlyList<SkillDto>>>> GetAll(CancellationToken cancellationToken)
    {
        var skills = await skillService.GetAllAsync(cancellationToken);
        return Ok(ApiResponseDto<IReadOnlyList<SkillDto>>.Ok(skills));
    }

    [HttpGet("grouped")]
    [ProducesResponseType(typeof(ApiResponseDto<IReadOnlyList<SkillCategoryDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponseDto<IReadOnlyList<SkillCategoryDto>>>> GetGrouped(CancellationToken cancellationToken)
    {
        var skills = await skillService.GetGroupedAsync(cancellationToken);
        return Ok(ApiResponseDto<IReadOnlyList<SkillCategoryDto>>.Ok(skills));
    }
}
