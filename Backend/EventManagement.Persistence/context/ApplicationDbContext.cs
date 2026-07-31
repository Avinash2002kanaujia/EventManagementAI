using Microsoft.EntityFrameworkCore;
using EventManagement.Domain.Entities;

namespace EventManagement.Persistence.Context;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(
        DbContextOptions<ApplicationDbContext> options
    ) : base(options)
    {
    }


    public DbSet<User> Users { get; set; }

    public DbSet<Role> Roles { get; set; }

    public DbSet<Event> Events { get; set; }

    public DbSet<Venue> Venues { get; set; }

    public DbSet<Ticket> Tickets { get; set; }

    public DbSet<Booking> Bookings { get; set; }

    public DbSet<Payment> Payments { get; set; }
}