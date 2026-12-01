using Microsoft.AspNetCore.Mvc;
using VishwaPortfolio.Api.DTOs;
using VishwaPortfolio.Api.Services.Interfaces;

namespace VishwaPortfolio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class CareerHighlightsController(ICareerHighlightService careerHighlightService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(ApiResponseDto<IReadOnlyList<CareerHighlightDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponseDto<IReadOnlyList<CareerHighlightDto>>>> GetAll(CancellationToken cancellationToken)
    {
        var highlights = await careerHighlightService.GetAllAsync(cancellationToken);
        return Ok(ApiResponseDto<IReadOnlyList<CareerHighlightDto>>.Ok(highlights));
    }
}
