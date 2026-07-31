using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Design;

namespace EventManagement.Persistence.Context;

public class ApplicationDbContextFactory 
    : IDesignTimeDbContextFactory<ApplicationDbContext>
{

    public ApplicationDbContext CreateDbContext(string[] args)
    {

        var optionsBuilder =
            new DbContextOptionsBuilder<ApplicationDbContext>();


        optionsBuilder.UseNpgsql(
            "Host=localhost;Port=5432;Database=eventmanagementdb;Username=postgres;Password=YOUR_PASSWORD"
        );


        return new ApplicationDbContext(
            optionsBuilder.Options
        );

    }

}