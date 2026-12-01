using FluentValidation;
using Microsoft.AspNetCore.Mvc;
using VishwaPortfolio.Api.DTOs;
using VishwaPortfolio.Api.Services.Interfaces;

namespace VishwaPortfolio.Api.Controllers;

[ApiController]
[Route("api/[controller]")]
[Produces("application/json")]
public class ContactController(
    IContactService contactService,
    IValidator<ContactMessageCreateDto> validator) : ControllerBase
{
    [HttpPost]
    [ProducesResponseType(typeof(ApiResponseDto<object>), StatusCodes.Status201Created)]
    [ProducesResponseType(typeof(ApiResponseDto<object>), StatusCodes.Status400BadRequest)]
    [ProducesResponseType(typeof(ApiResponseDto<object>), StatusCodes.Status503ServiceUnavailable)]
    public async Task<ActionResult<ApiResponseDto<object>>> Submit(
        [FromBody] ContactMessageCreateDto dto,
        CancellationToken cancellationToken)
    {
        var validation = await validator.ValidateAsync(dto, cancellationToken);
        if (!validation.IsValid)
        {
            var errors = string.Join(" ", validation.Errors.Select(e => e.ErrorMessage));
            return BadRequest(ApiResponseDto<object>.Fail(errors));
        }

        var result = await contactService.SubmitAsync(dto, cancellationToken);
        if (!result.Success)
        {
            return StatusCode(StatusCodes.Status503ServiceUnavailable, ApiResponseDto<object>.Fail(result.Message));
        }

        return StatusCode(
            StatusCodes.Status201Created,
            ApiResponseDto<object>.Ok(new { id = result.Id }, result.Message));
    }
}
