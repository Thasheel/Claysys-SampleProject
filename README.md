# Moms Garden

Moms Garden is a simple plant catalog application with a backend API and an ASP.NET Core MVC web app.  
Customers can browse plants, manage a cart, place basic orders, and contact the business. Admins can manage plants and images through a web dashboard.

---

## Features

- **User Accounts & Auth**
  - User registration with name, unique email, and password
  - Secure password hashing with BCrypt
  - Cookie-based authentication and role-based authorization (`User`, `Admin`)

- **Plant Catalog**
  - Public plant listing and detail pages
  - Admin CRUD for plants (name, price, stock, image URL)
  - Image upload (JPG/JPEG) stored under `wwwroot/images`

- **Cart & Orders**
  - Per-user cart (add, update quantity, remove items)
  - Checkout with address and payment method (text only)
  - Order and OrderItem creation with total calculation
  - Users can view their own orders

- **Contact & Admin Dashboard**
  - Contact form saved to `Contacts` table via API
  - Admin dashboard for managing plants and images
  - Clear error handling when API/web calls fail

---

## Project Structure

- `MomGarden.API` – ASP.NET Core Web API (plants, cart, orders, contacts, auth)
- `MomsGarden.Web` – ASP.NET Core MVC web app (UI, auth, admin dashboard)
- `MomsGardenApiTest` – xUnit test project for API tests

Database: **SQL Server** (via Entity Framework Core)  
Main tables: `Users`, `Plants`, `Carts`, `Contacts`, `Orders`, `OrderItems`, `Logs`

---

## Technology Stack

- **Backend / Web**
  - .NET **10.0** (target framework `net10.0`)
  - ASP.NET Core Web API
  - ASP.NET Core MVC + Razor Views

- **Data & Security**
  - Entity Framework Core (`Microsoft.EntityFrameworkCore`)
  - SQL Server (connection string `DefaultConnection`)
  - BCrypt.Net-Next (password hashing)

- **Frontend Assets**
  - Bootstrap
  - jQuery, jQuery Validation, jQuery Validation Unobtrusive
  - Custom CSS & JS under `wwwroot/css` and `wwwroot/js`

- **Logging & Diagnostics**
  - Serilog.AspNetCore
  - Serilog.Sinks.Console
  - Serilog.Sinks.MSSqlServer

- **Testing**
  - xUnit
  - Microsoft.AspNetCore.Mvc.Testing
  - coverlet.collector (code coverage)

- **API Docs**
  - Swashbuckle.AspNetCore (Swagger / OpenAPI UI)

---

## Getting Started

### Prerequisites

- .NET SDK (supporting `net10.0`)
- SQL Server instance (local or remote)
- Visual Studio / Rider / VS Code (optional but recommended)

### Clone the Repository

git clone <YOUR_REPO_URL>
cd MomsGardenSolution
