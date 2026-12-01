using Microsoft.AspNetCore.Mvc;
using VishwaPortfolio.Api.DTOs;
using VishwaPortfolio.Api.Services.Interfaces;

namespace VishwaPortfolio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class ProjectsController(IProjectService projectService) : ControllerBase
{
    [HttpGet]
    [ProducesResponseType(typeof(ApiResponseDto<IReadOnlyList<ProjectDto>>), StatusCodes.Status200OK)]
    public async Task<ActionResult<ApiResponseDto<IReadOnlyList<ProjectDto>>>> GetAll(CancellationToken cancellationToken)
    {
        var projects = await projectService.GetAllAsync(cancellationToken);
        return Ok(ApiResponseDto<IReadOnlyList<ProjectDto>>.Ok(projects));
    }

    [HttpGet("{id:int}")]
    [ProducesResponseType(typeof(ApiResponseDto<ProjectDto>), StatusCodes.Status200OK)]
    [ProducesResponseType(typeof(ApiResponseDto<ProjectDto>), StatusCodes.Status404NotFound)]
    public async Task<ActionResult<ApiResponseDto<ProjectDto>>> GetById(int id, CancellationToken cancellationToken)
    {
        var project = await projectService.GetByIdAsync(id, cancellationToken);
        if (project is null)
        {
            return NotFound(ApiResponseDto<ProjectDto>.Fail($"Project with id {id} was not found."));
        }

        return Ok(ApiResponseDto<ProjectDto>.Ok(project));
    }
}
