# 🎟️ EventManagementAI

An AI-powered Event Management System built using **ASP.NET Core Web API, React, PostgreSQL, and modern cloud-ready technologies**.

The platform allows users to browse events, book tickets, make payments, receive QR-code tickets, and download PDF tickets.

---

# 🚀 Features

## 👤 User Features

- User registration and login
- JWT-based authentication
- Browse available events
- View event details
- Book event tickets
- Online payment integration
- Generate QR code tickets
- Download PDF ticket
- View booking history
- Manage profile


## 🛠️ Admin Features

- Admin authentication
- Create events
- Update events
- Delete events
- Manage venues
- Manage tickets
- View bookings
- Manage users


---

# 🏗️ Project Architecture

The project follows a clean architecture approach:

```
EventManagementAI

│
├── Backend
│
│   ├── EventManagement.API
│   │       ├── Controllers
│   │       ├── Middleware
│   │       └── Program.cs
│   │
│   ├── EventManagement.Application
│   │       ├── DTOs
│   │       └── Interfaces
│   │
│   ├── EventManagement.Domain
│   │       └── Entities
│   │
│   ├── EventManagement.Infrastructure
│   │       └── Services
│   │
│   └── EventManagement.Persistence
│           ├── Database Context
│           ├── Migrations
│           └── Seed Data
│
│
└── Frontend
        ├── React
        ├── Vite
        ├── Tailwind CSS
        └── Axios
```

---

# 🧰 Tech Stack

## Backend

- ASP.NET Core Web API (.NET 10)
- Entity Framework Core
- PostgreSQL
- JWT Authentication
- Swagger API Documentation
- Dependency Injection
- Clean Architecture


## Frontend

- React.js
- Vite
- Tailwind CSS
- Axios
- React Router


## Database

- PostgreSQL


## Third Party Services

- Stripe Payment Gateway
- QR Code Generator
- PDF Ticket Generator


---

# 📋 Prerequisites

Before running the project install:

## Backend Requirements

- .NET SDK 10+

Check:

```bash
dotnet --version
```

---

## Frontend Requirements

- Node.js 18+

Check:

```bash
node -v
```

- npm

Check:

```bash
npm -v
```

---

## Database

Install PostgreSQL:

```bash
psql --version
```

---

# ⚙️ Backend Setup

Go to backend folder:

```bash
cd Backend/EventManagement.API
```

Restore packages:

```bash
dotnet restore
```

Build project:

```bash
dotnet build
```


---

# 🗄️ Database Configuration

Update:

```
Backend/EventManagement.API/appsettings.json
```

Example:

```json
{
  "ConnectionStrings": {
    "DefaultConnection":
    "Host=localhost;Port=5432;Database=eventmanagementdb;Username=yourusername;Password=yourpassword"
  }
}
```


Create database:

```sql
CREATE DATABASE eventmanagementdb;
```


Run migrations:

```bash
dotnet ef database update
```


Start backend:

```bash
dotnet run
```


Backend runs:

```
http://localhost:5208
```


Swagger:

```
http://localhost:5208/swagger
```

---

# 🎨 Frontend Setup


Go to frontend:

```bash
cd Frontend
```


Install dependencies:

```bash
npm install
```


Start React application:

```bash
npm run dev
```


Frontend runs:

```
http://localhost:5173
```

---

# 🔐 Authentication Flow


1. User registers

2. User logs in

3. Backend generates JWT token

4. Token stored in browser local storage

5. Axios interceptor sends token:

```
Authorization:
Bearer <JWT_TOKEN>
```


---

# 💳 Payment Flow


```
User
 |
 | Select Event
 |
 | Create Booking
 |
 | Stripe Payment
 |
 | Payment Success
 |
 | Generate QR Code
 |
 | Generate PDF Ticket
 |
 | Download Ticket
```

---

# 🎫 Ticket Generation


After successful payment:

- Unique QR code generated
- QR stored in:

```
wwwroot/qrcodes
```

Example:

```
/qrcodes/ticket-id.png
```


PDF ticket contains:

- Event name
- Venue
- Date
- Booking details
- Payment status
- QR Code


---

# 📡 API Endpoints


## Authentication

```
POST /api/Auth/register

POST /api/Auth/login
```


## Events

```
GET    /api/Event

POST   /api/Event

PUT    /api/Event/{id}

DELETE /api/Event/{id}
```


## Tickets

```
GET /api/Ticket/my-tickets

GET /api/Ticket/download/{bookingId}
```


## Booking

```
POST /api/Booking

GET /api/Booking/my-bookings
```


---

# 🧪 Testing

Tools used:

- Swagger
- Postman
- Browser Developer Tools


---

# 🐳 Docker Support

Build image:

```bash
docker build -t eventmanagementapi .
```


Run container:

```bash
docker run -p 5208:8080 eventmanagementapi
```


---

# 📁 Environment Variables

Example:

```
JWT_KEY=
JWT_ISSUER=
JWT_AUDIENCE=

STRIPE_SECRET_KEY=

DATABASE_CONNECTION_STRING=
```


---

# 👨‍💻 Developer

**Avinash Kanaujia**

MCA Graduate | Associate Cloud Engineer Trainee

Skills:

- .NET
- React
- Cloud
- DevOps
- AI/ML


---

# 📜 License

This project is created for learning, development, and portfolio purposes.
