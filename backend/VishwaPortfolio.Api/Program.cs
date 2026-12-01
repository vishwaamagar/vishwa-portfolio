using FluentValidation;
using VishwaPortfolio.Api.Configuration;
using VishwaPortfolio.Api.Data;
using VishwaPortfolio.Api.Middleware;
using VishwaPortfolio.Api.Services;
using VishwaPortfolio.Api.Services.Interfaces;
using VishwaPortfolio.Api.Validators;

var builder = WebApplication.CreateBuilder(args);

builder.Services.Configure<SmtpSettings>(builder.Configuration.GetSection(SmtpSettings.SectionName));
builder.Services.Configure<CorsSettings>(builder.Configuration.GetSection(CorsSettings.SectionName));

var corsSettings = builder.Configuration.GetSection(CorsSettings.SectionName).Get<CorsSettings>()
                   ?? new CorsSettings();

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new()
    {
        Title = "VISHWA.DEV Portfolio API",
        Version = "v1",
        Description = "Local ASP.NET Core Web API for the VISHWA.DEV personal portfolio."
    });
});

builder.Services.AddCors(options =>
{
    options.AddPolicy("PortfolioCors", policy =>
    {
        var origins = corsSettings.AllowedOrigins is { Length: > 0 }
            ? corsSettings.AllowedOrigins
            : ["http://localhost:4200"];

        policy.WithOrigins(origins)
            .AllowAnyHeader()
            .AllowAnyMethod();
    });
});

builder.Services.AddSingleton<ISqlConnectionFactory, SqlConnectionFactory>();
builder.Services.AddScoped<IProjectService, ProjectService>();
builder.Services.AddScoped<ISkillService, SkillService>();
builder.Services.AddScoped<ICareerHighlightService, CareerHighlightService>();
builder.Services.AddScoped<IContactService, ContactService>();
builder.Services.AddScoped<IEmailService, EmailService>();
builder.Services.AddValidatorsFromAssemblyContaining<ContactMessageCreateDtoValidator>();

var app = builder.Build();

app.UseMiddleware<ExceptionHandlingMiddleware>();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI(options =>
    {
        options.SwaggerEndpoint("/swagger/v1/swagger.json", "VISHWA.DEV Portfolio API v1");
        options.RoutePrefix = "swagger";
    });
}

app.UseHttpsRedirection();
app.UseCors("PortfolioCors");
app.UseAuthorization();
app.MapControllers();

app.Run();
