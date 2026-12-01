using Microsoft.Data.SqlClient;
using VishwaPortfolio.Api.Data;
using VishwaPortfolio.Api.DTOs;
using VishwaPortfolio.Api.Models;
using VishwaPortfolio.Api.Services.Interfaces;

namespace VishwaPortfolio.Api.Services;

public class ProjectService(ISqlConnectionFactory connectionFactory, ILogger<ProjectService> logger) : IProjectService
{
    public async Task<IReadOnlyList<ProjectDto>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        var projects = await LoadProjectsAsync(cancellationToken);
        return projects
            .Where(p => p.IsActive)
            .OrderBy(p => p.DisplayOrder)
            .Select(MapToDto)
            .ToList();
    }

    public async Task<ProjectDto?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        var projects = await LoadProjectsAsync(cancellationToken);
        var project = projects.FirstOrDefault(p => p.Id == id && p.IsActive);
        return project is null ? null : MapToDto(project);
    }

    private async Task<IReadOnlyList<Project>> LoadProjectsAsync(CancellationToken cancellationToken)
    {
        if (!connectionFactory.IsConfigured)
        {
            return PortfolioSeedData.Projects;
        }

        try
        {
            await using var connection = connectionFactory.CreateConnection();
            await using var command = new SqlCommand("usp_Projects_GetAll", connection)
            {
                CommandType = System.Data.CommandType.StoredProcedure
            };

            await connection.OpenAsync(cancellationToken);
            await using var reader = await command.ExecuteReaderAsync(cancellationToken);

            var results = new List<Project>();
            while (await reader.ReadAsync(cancellationToken))
            {
                results.Add(ReadProject(reader));
            }

            return results.Count > 0 ? results : PortfolioSeedData.Projects;
        }
        catch (Exception ex)
        {
            logger.LogWarning(ex, "Falling back to seed projects because SQL Server is unavailable.");
            return PortfolioSeedData.Projects;
        }
    }

    private static Project ReadProject(SqlDataReader reader) => new()
    {
        Id = reader.GetInt32(reader.GetOrdinal("Id")),
        Title = reader.GetString(reader.GetOrdinal("Title")),
        Role = reader.GetString(reader.GetOrdinal("Role")),
        Overview = reader.GetString(reader.GetOrdinal("Overview")),
        Technologies = reader.GetString(reader.GetOrdinal("Technologies")),
        Features = reader.GetString(reader.GetOrdinal("Features")),
        Architecture = reader.GetString(reader.GetOrdinal("Architecture")),
        FrontendDetails = reader.GetString(reader.GetOrdinal("FrontendDetails")),
        BackendDetails = reader.GetString(reader.GetOrdinal("BackendDetails")),
        DatabaseDetails = reader.GetString(reader.GetOrdinal("DatabaseDetails")),
        ChallengesSolutions = reader.GetString(reader.GetOrdinal("ChallengesSolutions")),
        DisplayOrder = reader.GetInt32(reader.GetOrdinal("DisplayOrder")),
        IsActive = reader.GetBoolean(reader.GetOrdinal("IsActive"))
    };

    private static ProjectDto MapToDto(Project project) => new()
    {
        Id = project.Id,
        Title = project.Title,
        Role = project.Role,
        Overview = project.Overview,
        Technologies = SplitPipe(project.Technologies),
        Features = SplitPipe(project.Features),
        Architecture = project.Architecture,
        FrontendDetails = project.FrontendDetails,
        BackendDetails = project.BackendDetails,
        DatabaseDetails = project.DatabaseDetails,
        ChallengesSolutions = project.ChallengesSolutions,
        DisplayOrder = project.DisplayOrder
    };

    private static List<string> SplitPipe(string value) =>
        value.Split('|', StringSplitOptions.RemoveEmptyEntries | StringSplitOptions.TrimEntries).ToList();
}
