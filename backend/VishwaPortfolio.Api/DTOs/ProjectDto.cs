namespace VishwaPortfolio.Api.DTOs;

public class ProjectDto
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string Overview { get; set; } = string.Empty;
    public List<string> Technologies { get; set; } = [];
    public List<string> Features { get; set; } = [];
    public string Architecture { get; set; } = string.Empty;
    public string FrontendDetails { get; set; } = string.Empty;
    public string BackendDetails { get; set; } = string.Empty;
    public string DatabaseDetails { get; set; } = string.Empty;
    public string ChallengesSolutions { get; set; } = string.Empty;
    public int DisplayOrder { get; set; }
}
