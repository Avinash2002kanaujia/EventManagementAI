using System.ComponentModel.DataAnnotations;

namespace EventManagement.Domain.Entities;

public class Registration
{
    [Key]
    public Guid Id { get; set; }

    public Guid UserId { get; set; }

    public User? User { get; set; }

    public Guid EventId { get; set; }

    public Event? Event { get; set; }

    public DateTime RegisteredAt { get; set; } = DateTime.UtcNow;

    public string Status { get; set; } = "Registered";
}