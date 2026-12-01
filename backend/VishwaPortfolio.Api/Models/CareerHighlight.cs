namespace VishwaPortfolio.Api.Models;

public class CareerHighlight
{
    public int Id { get; set; }
    public string Title { get; set; } = string.Empty;
    public string Description { get; set; } = string.Empty;
    public string? RelatedProject { get; set; }
    public int DisplayOrder { get; set; }
    public bool IsActive { get; set; } = true;
}
