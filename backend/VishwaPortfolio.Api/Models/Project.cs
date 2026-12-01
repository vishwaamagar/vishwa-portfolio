namespace VishwaPortfolio.Api.Models;

public class Project
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Role { get; set; } = string.Empty;
    public string Overview { get; set; } = string.Empty;
    public string Technologies { get; set; } = string.Empty;
    public string Features { get; set; } = string.Empty;
    public string Architecture { get; set; } = string.Empty;
    public string FrontendDetails { get; set; } = string.Empty;
    public string BackendDetails { get; set; } = string.Empty;
    public string DatabaseDetails { get; set; } = string.Empty;
    public string ChallengesSolutions { get; set; } = string.Empty;
    public int DisplayOrder { get; set; }
    public bool IsActive { get; set; } = true;
}
