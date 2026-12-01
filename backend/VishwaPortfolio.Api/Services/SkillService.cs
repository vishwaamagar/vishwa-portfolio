using Microsoft.Data.SqlClient;
using VishwaPortfolio.Api.Data;
using VishwaPortfolio.Api.DTOs;
using VishwaPortfolio.Api.Models;
using VishwaPortfolio.Api.Services.Interfaces;

namespace VishwaPortfolio.Api.Services;

public class SkillService(ISqlConnectionFactory connectionFactory, ILogger<SkillService> logger) : ISkillService
{
    private static readonly string[] CategoryOrder =
    [
        "Frontend",
        "Backend",
        "Desktop",
        "Database",
        "Cloud/DevOps",
        "Tools",
        "Architecture"
    ];

    public async Task<IReadOnlyList<SkillDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var skills = await LoadSkillsAsync(cancellationToken);
        return skills
            .Where(s => s.IsActive)
            .OrderBy(s => Array.IndexOf(CategoryOrder, s.Category) is var index && index >= 0 ? index : 99)
            .ThenBy(s => s.DisplayOrder)
            .Select(s => new SkillDto
            {
                Id = s.Id,
                Category = s.Category,
                Name = s.Name,
                DisplayOrder = s.DisplayOrder
            })
            .ToList();
    }

    public async Task<IReadOnlyList<SkillCategoryDto>> GetGroupedAsync(CancellationToken cancellationToken = default)
    {
        var skills = await GetAllAsync(cancellationToken);
        return CategoryOrder
            .Select(category => new SkillCategoryDto
            {
                Category = category,
                Skills = skills.Where(s => s.Category == category).Select(s => s.Name).ToList()
            })
            .Where(group => group.Skills.Count > 0)
            .ToList();
    }

    private async Task<IReadOnlyList<Skill>> LoadSkillsAsync(CancellationToken cancellationToken)
    {
        if (!connectionFactory.IsConfigured)
        {
            return PortfolioSeedData.Skills;
        }

        try
        {
            await using var connection = connectionFactory.CreateConnection();
            await using var command = new SqlCommand("usp_Skills_GetAll", connection)
            {
                CommandType = System.Data.CommandType.StoredProcedure
            };

            await connection.OpenAsync(cancellationToken);
            await using var reader = await command.ExecuteReaderAsync(cancellationToken);

            var results = new List<Skill>();
            while (await reader.ReadAsync(cancellationToken))
            {
                results.Add(new Skill
                {
                    Id = reader.GetInt32(reader.GetOrdinal("Id")),
                    Category = reader.GetString(reader.GetOrdinal("Category")),
                    Name = reader.GetString(reader.GetOrdinal("Name")),
                    DisplayOrder = reader.GetInt32(reader.GetOrdinal("DisplayOrder")),
                    IsActive = reader.GetBoolean(reader.GetOrdinal("IsActive"))
                });
            }

            return results.Count > 0 ? results : PortfolioSeedData.Skills;
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Falling back to seed skills because SQL Server is unavailable.");
            return PortfolioSeedData.Skills;
        }
    }
}
