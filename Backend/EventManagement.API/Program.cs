using System.Text;
using EventManagement.Application.Interfaces;
using EventManagement.Infrastructure.Authentication;
using EventManagement.Infrastructure.Services;
using EventManagement.Persistence.Context;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.EntityFrameworkCore;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi.Models;
using QuestPDF.Infrastructure;


var builder = WebApplication.CreateBuilder(args);

QuestPDF.Settings.License = LicenseType.Community;


// =========================================
// CORS
// =========================================

builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowReact", policy =>
    {
        policy
            .WithOrigins(
                "http://localhost:5173",
                "http://127.0.0.1:5173"
            )
            .AllowAnyHeader()
            .AllowAnyMethod()
            .AllowCredentials();
    });
});



// =========================================
// Controllers
// =========================================

builder.Services.AddControllers();



// =========================================
// Database
// =========================================

builder.Services.AddDbContext<ApplicationDbContext>(options =>
    options.UseNpgsql(
        builder.Configuration
        .GetConnectionString("DefaultConnection")
    ));



// =========================================
// Dependency Injection
// =========================================

builder.Services.AddScoped<IJwtService, JwtService>();

builder.Services.AddScoped<IAuthService, AuthService>();

builder.Services.AddScoped<IEventService, EventService>();

builder.Services.AddScoped<IVenueService, VenueService>();

builder.Services.AddScoped<ITicketService, TicketService>();

builder.Services.AddScoped<IBookingService, BookingService>();

builder.Services.AddScoped<IPaymentService, PaymentService>();

builder.Services.AddScoped<IStripePaymentService, StripePaymentService>();

builder.Services.AddScoped<IQRCodeService, QRCodeService>();

builder.Services.AddScoped<IAdminService, AdminService>();

builder.Services.AddScoped<TicketPdfService>();



// =========================================
// JWT Authentication
// =========================================


var key = Encoding.UTF8.GetBytes(
    builder.Configuration["Jwt:Key"]!
);


builder.Services
.AddAuthentication(
    JwtBearerDefaults.AuthenticationScheme
)
.AddJwtBearer(options =>
{

    options.TokenValidationParameters =
        new TokenValidationParameters
        {

            ValidateIssuer = true,

            ValidateAudience = true,

            ValidateLifetime = true,

            ValidateIssuerSigningKey = true,


            ValidIssuer =
            builder.Configuration["Jwt:Issuer"],


            ValidAudience =
            builder.Configuration["Jwt:Audience"],


            IssuerSigningKey =
            new SymmetricSecurityKey(key),


            ClockSkew = TimeSpan.Zero
        };

});


builder.Services.AddAuthorization();



// =========================================
// Swagger
// =========================================


builder.Services.AddEndpointsApiExplorer();


builder.Services.AddSwaggerGen(options =>
{

    options.AddSecurityDefinition(
        "Bearer",
        new OpenApiSecurityScheme
        {

            Name="Authorization",

            Type=SecuritySchemeType.Http,

            Scheme="Bearer",

            BearerFormat="JWT",

            In=ParameterLocation.Header,

            Description=
            "Enter JWT token: Bearer {token}"

        });



    options.AddSecurityRequirement(
        new OpenApiSecurityRequirement
        {

            {

                new OpenApiSecurityScheme
                {

                    Reference =
                    new OpenApiReference
                    {

                        Type =
                        ReferenceType.SecurityScheme,

                        Id="Bearer"

                    }

                },

                Array.Empty<string>()

            }

        });

});



// =========================================
// BUILD APP
// =========================================

var app = builder.Build();



// =========================================
// Stripe
// =========================================

Stripe.StripeConfiguration.ApiKey =
    builder.Configuration["Stripe:SecretKey"];





// =========================================
// Database Seed
// =========================================

using(var scope = app.Services.CreateScope())
{

    var db =
    scope.ServiceProvider
    .GetRequiredService<ApplicationDbContext>();


    db.Database.EnsureCreated();


    await EventManagement.Persistence.Seed.DbSeeder
    .SeedRolesAsync(db);

}





// =========================================
// Middleware
// =========================================


if(app.Environment.IsDevelopment())
{

    app.UseSwagger();

    app.UseSwaggerUI();

}



// Middleware

app.UseHttpsRedirection();

app.UseStaticFiles();

app.UseCors("AllowReact");

app.UseAuthentication();

app.UseAuthorization();

app.MapControllers();

app.Run();
