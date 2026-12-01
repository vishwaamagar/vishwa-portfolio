using Microsoft.Data.SqlClient;

namespace VishwaPortfolio.Api.Data;

public interface ISqlConnectionFactory
{
    bool IsConfigured { get; }
    SqlConnection CreateConnection();
}
