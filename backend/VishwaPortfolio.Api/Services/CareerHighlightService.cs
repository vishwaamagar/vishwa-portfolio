using Microsoft.Data.SqlClient;
using VishwaPortfolio.Api.Data;
using VishwaPortfolio.Api.DTOs;
using VishwaPortfolio.Api.Models;
using VishwaPortfolio.Api.Services.Interfaces;

namespace VishwaPortfolio.Api.Services;

public class CareerHighlightService(
    ISqlConnectionFactory connectionFactory,
    ILogger<CareerHighlightService> logger) : ICareerHighlightService
{
    public async Task<IReadOnlyList<CareerHighlightDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var highlights = await LoadHighlightsAsync(cancellationToken);
        return highlights
            .Where(h => h.IsActive)
            .OrderBy(h => h.DisplayOrder)
            .Select(h => new CareerHighlightDto
            {
                Id = h.Id,
                Title = h.Title,
                Description = h.Description,
                RelatedProject = h.RelatedProject,
                DisplayOrder = h.DisplayOrder
            })
            .ToList();
    }

    private async Task<IReadOnlyList<CareerHighlight>> LoadHighlightsAsync(CancellationToken cancellationToken)
    {
        if (!connectionFactory.IsConfigured)
        {
            return PortfolioSeedData.CareerHighlights;
        }

        try
        {
            await using var connection = connectionFactory.CreateConnection();
            await using var command = new SqlCommand("usp_CareerHighlights_GetAll", connection)
            {
                CommandType = System.Data.CommandType.StoredProcedure
            };

            await connection.OpenAsync(cancellationToken);
            await using var reader = await command.ExecuteReaderAsync(cancellationToken);

            var results = new List<CareerHighlight>();
            while (await reader.ReadAsync(cancellationToken))
            {
                results.Add(new CareerHighlight
                {
                    Id = reader.GetInt32(reader.GetOrdinal("Id")),
                    Title = reader.GetString(reader.GetOrdinal("Title")),
                    Description = reader.GetString(reader.GetOrdinal("Description")),
                    RelatedProject = reader.IsDBNull(reader.GetOrdinal("RelatedProject"))
                        ? null
                        : reader.GetString(reader.GetOrdinal("RelatedProject")),
                    DisplayOrder = reader.GetInt32(reader.GetOrdinal("DisplayOrder")),
                    IsActive = reader.GetBoolean(reader.GetOrdinal("IsActive"))
                });
            }

            return results.Count > 0 ? results : PortfolioSeedData.CareerHighlights;
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Falling back to seed career highlights because SQL Server is unavailable.");
            return PortfolioSeedData.CareerHighlights;
        }
    }
}
