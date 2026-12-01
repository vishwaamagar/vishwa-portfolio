namespace VishwaPortfolio.Api.DTOs;

public class SkillDto
{
    public int Id { get; set; }
    public string Category { get; set; } = string.Empty;
    public string Name { get; set; } = string.Empty;
    public int DisplayOrder { get; set; }
}

public class SkillCategoryDto
{
    public string Category { get; set; } = string.Empty;
    public List<string> Skills { get; set; } = [];
}
