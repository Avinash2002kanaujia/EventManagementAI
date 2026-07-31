using EventManagement.Domain.Entities;
using EventManagement.Persistence.Context;
using Microsoft.EntityFrameworkCore;
using BCrypt.Net;

namespace EventManagement.Persistence.Seed;

public static class DbSeeder
{
    public static async Task SeedRolesAsync(ApplicationDbContext context)
    {
        // Create Roles
        if (!context.Roles.Any())
        {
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


        // Create Admin User
        var adminRole = await context.Roles
            .FirstOrDefaultAsync(r => r.Name == "Admin");


        if (adminRole == null)
            throw new Exception("Admin role not found");


        var adminExists = context.Users
            .Any(u => u.Email == "admin@gmail.com");


        if (!adminExists)
        {
            var admin = new User
            {
                FirstName = "Admin",
                LastName = "User",
                Email = "admin@gmail.com",
                Phone = "9999999999",

                PasswordHash = BCrypt.Net.BCrypt.HashPassword(
                    "Admin@123"
                ),

                RoleId = adminRole.Id
            };


            context.Users.Add(admin);

            await context.SaveChangesAsync();
        }
    }
}