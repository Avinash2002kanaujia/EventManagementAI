# EventHub — Project Requirements

## Purpose

EventHub is a web application for publishing events, booking tickets, taking payments, and issuing downloadable tickets with QR codes.

## User roles

- **Attendee:** register, sign in, browse events, book tickets, pay, view profile, and download paid tickets.
- **Admin:** access the admin dashboard and create, read, update, and delete events, venues, and ticket types.

## Functional requirements

- Authentication uses JWT tokens and stores the signed-in user role.
- The public event catalogue supports event details and ticket selection.
- A booking validates ticket availability and event capacity.
- Payment records are tied to bookings; successful payments generate QR codes.
- Users can view paid tickets and download a PDF ticket.
- The profile page shows the signed-in user’s basic information and role.
- The admin dashboard shows user, event, booking, and revenue totals.
- Event CRUD is available at `/admin/events`; the API only permits Admin users to change events, venues, or ticket types.

## Technical requirements

- .NET 10 ASP.NET Core API
- PostgreSQL database via Entity Framework Core and Npgsql
- React 19 + Vite frontend
- JWT bearer authentication
- Stripe payment integration
- QuestPDF ticket generation and QRCoder QR generation

## Local configuration

1. Create a PostgreSQL database named `eventmanagementdb` and configure `ConnectionStrings:DefaultConnection` in `Backend/EventManagement.API/appsettings.json`.
2. Configure valid Stripe keys in the `Stripe` configuration section before using live payment flows.
3. Run the API on `http://127.0.0.1:5208`.
4. Run the frontend on `http://127.0.0.1:5173`.

The development admin account is seeded as `admin@gmail.com` with password `Admin@123`.
