using Microsoft.Data.SqlClient;
using VishwaPortfolio.Api.Data;
using VishwaPortfolio.Api.DTOs;
using VishwaPortfolio.Api.Models;
using VishwaPortfolio.Api.Services.Interfaces;

namespace VishwaPortfolio.Api.Services;

public class ContactService(
    ISqlConnectionFactory connectionFactory,
    IEmailService emailService,
    ILogger<ContactService> logger) : IContactService
{
    public async Task<(bool Success, string Message, int? Id)> SubmitAsync(
        ContactMessageCreateDto dto,
        CancellationToken cancellationToken = default)
    {
        var contact = new ContactMessage
        {
            Name = dto.Name.Trim(),
            Email = dto.Email.Trim(),
            Subject = dto.Subject.Trim(),
            Message = dto.Message.Trim(),
            CreatedAtUtc = DateTime.UtcNow
        };

        if (!connectionFactory.IsConfigured)
        {
            logger.LogWarning("Contact message received but SQL Server is not configured. Message was not persisted.");
            var emailedWithoutDb = await emailService.SendContactNotificationAsync(contact, cancellationToken);
            return (
                false,
                emailedWithoutDb
                    ? "Message could not be saved because the database is not configured, but the email notification was attempted."
                    : "Contact storage is unavailable. Configure DefaultConnection and run the SQL scripts, then retry.",
                null);
        }

        try
        {
            await using var connection = connectionFactory.CreateConnection();
            await using var command = new SqlCommand("usp_ContactMessages_Insert", connection)
            {
                CommandType = System.Data.CommandType.StoredProcedure
            };

            command.Parameters.AddWithValue("@Name", contact.Name);
            command.Parameters.AddWithValue("@Email", contact.Email);
            command.Parameters.AddWithValue("@Subject", contact.Subject);
            command.Parameters.AddWithValue("@Message", contact.Message);
            command.Parameters.AddWithValue("@CreatedAtUtc", contact.CreatedAtUtc);

            var idParam = new SqlParameter("@NewId", System.Data.SqlDbType.Int)
            {
                Direction = System.Data.ParameterDirection.Output
            };
            command.Parameters.Add(idParam);

            await connection.OpenAsync(cancellationToken);
            await command.ExecuteNonQueryAsync(cancellationToken);

            contact.Id = idParam.Value is int id ? id : Convert.ToInt32(idParam.Value);

            var emailed = await emailService.SendContactNotificationAsync(contact, cancellationToken);
            contact.EmailNotificationSent = emailed;

            if (emailed)
            {
                await MarkEmailSentAsync(connection, contact.Id, cancellationToken);
            }

            return (
                true,
                emailed
                    ? "Message submitted successfully. Email notification sent."
                    : "Message submitted successfully. Configure SMTP settings to enable email notifications.",
                contact.Id);
        }
        catch (Exception ex)
        {
            logger.LogError(ex, "Failed to persist contact message.");
            return (false, "Unable to save the contact message. Verify SQL Server setup and try again.", null);
        }
    }

    private static async Task MarkEmailSentAsync(SqlConnection connection, int id, CancellationToken cancellationToken)
    {
        await using var command = new SqlCommand("usp_ContactMessages_MarkEmailSent", connection)
        {
            CommandType = System.Data.CommandType.StoredProcedure
        };
        command.Parameters.AddWithValue("@Id", id);
        await command.ExecuteNonQueryAsync(cancellationToken);
    }
}
