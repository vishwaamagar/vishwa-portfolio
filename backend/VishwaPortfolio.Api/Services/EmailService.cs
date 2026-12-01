using System.Net;
using System.Net.Mail;
using Microsoft.Extensions.Options;
using VishwaPortfolio.Api.Configuration;
using VishwaPortfolio.Api.Models;
using VishwaPortfolio.Api.Services.Interfaces;

namespace VishwaPortfolio.Api.Services;

public class EmailService(
    IOptions<SmtpSettings> smtpOptions,
    ILogger<EmailService> logger) : IEmailService
{
    private readonly SmtpSettings _settings = smtpOptions.Value;

    public async Task<bool> SendContactNotificationAsync(ContactMessage message, CancellationToken cancellationToken = default)
    {
        if (!_settings.Enabled)
        {
            logger.LogInformation("SMTP is disabled. Skipping email notification for contact message {Id}.", message.Id);
            return false;
        }

        if (string.IsNullOrWhiteSpace(_settings.Host) ||
            string.IsNullOrWhiteSpace(_settings.FromEmail) ||
            string.IsNullOrWhiteSpace(_settings.ToEmail))
        {
            logger.LogWarning("SMTP settings are incomplete. Skipping email notification.");
            return false;
        }

        using var client = new SmtpClient(_settings.Host, _settings.Port)
        {
            EnableSsl = _settings.EnableSsl,
            DeliveryMethod = SmtpDeliveryMethod.Network,
            UseDefaultCredentials = false
        };

        if (!string.IsNullOrWhiteSpace(_settings.Username))
        {
            client.Credentials = new NetworkCredential(_settings.Username, _settings.Password);
        }

        using var mail = new MailMessage
        {
            From = new MailAddress(_settings.FromEmail, _settings.FromName),
            Subject = $"[VISHWA.DEV] {message.Subject}",
            Body =
                $"""
                New portfolio contact message

                Name: {message.Name}
                Email: {message.Email}
                Subject: {message.Subject}
                Received (UTC): {message.CreatedAtUtc:u}

                Message:
                {message.Message}
                """,
            IsBodyHtml = false
        };

        mail.To.Add(_settings.ToEmail);
        mail.ReplyToList.Add(new MailAddress(message.Email, message.Name));

        try
        {
            await client.SendMailAsync(mail, cancellationToken);
            logger.LogInformation("Contact notification email sent for message {Id}.", message.Id);
            return true;
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to send contact notification email for message {Id}.", message.Id);
            return false;
        }
    }
}
