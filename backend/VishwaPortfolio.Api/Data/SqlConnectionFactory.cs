using Microsoft.Data.SqlClient;

namespace VishwaPortfolio.Api.Data;

public class SqlConnectionFactory(IConfiguration configuration) : ISqlConnectionFactory
{
    private readonly string? _connectionString = configuration.GetConnectionString("DefaultConnection");

    public bool IsConfigured => !string.IsNullOrWhiteSpace(_connectionString);

    public SqlConnection CreateConnection()
    {
        if (!IsConfigured)
        {
            throw new InvalidOperationException(
                "SQL Server connection string 'DefaultConnection' is not configured. " +
                "Update appsettings.Development.json or user secrets after running the SQL scripts.");
        }

        return new SqlConnection(_connectionString);
    }
}
