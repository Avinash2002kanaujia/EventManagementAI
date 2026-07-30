using EventManagement.Domain.Entities;
using EventManagement.Persistence.Context;

namespace EventManagement.Persistence.Seed;

public static class DbSeeder
{
    public static async Task SeedRolesAsync(ApplicationDbContext context)
    {
        if (context.Roles.Any())
            return;

        var roles = new List<Role>
        {
            new Role
            {
                Name="Admin",
                Description="System Administrator"
            },
            new Role
            {
                Name="Organizer",
                Description="Event Organizer"
            },
            new Role
            {
                Name="Attendee",
                Description="Event Attendee"
            },
            new Role
            {
                Name="Vendor",
                Description="Vendor"
            }
        };

        context.Roles.AddRange(roles);

        await context.SaveChangesAsync();
    }
}