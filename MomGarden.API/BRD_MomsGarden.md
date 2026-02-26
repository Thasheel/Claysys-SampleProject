## Moms Garden – Business Requirements (Moderate)

---

### 1. Overview

- **Project:** Moms Garden (Web + API)  
- **Goal:** Provide a simple online plant catalog where customers can browse plants, manage a cart, place basic orders, and contact the business, while admins manage products and images through a web dashboard.

---

### 2. Scope

#### 2.1 In Scope

- **Users & Authentication**
  - User registration with name, unique email, and password.
  - User login via API; API returns name, email, and role.
  - Cookie‑based authentication in the web app with roles (`User`, `Admin`).

- **Plant Catalog**
  - Admin CRUD for plants (name, price, stock, image URL).
  - Upload JPG/JPEG images from the web app and store them in `wwwroot/images`.
  - Public listing of plants and individual plant details.

- **Cart & Orders**
  - Per‑user cart: add plants, increase quantity if item already exists, remove items.
  - Checkout: collect address and payment method (text only).
  - Create `Order` and `OrderItem` records from current cart, compute total amount, clear cart.
  - Allow users to view their own orders.

- **Contact & Admin**
  - Contact form on web app (name, email, phone, message) submitted to API and stored in `Contacts`.
  - Admin dashboard (web app) for managing plants and images; only available to `Admin` users.

#### 2.2 Out of Scope (Current Version)

- Online payment gateway integration and payment status tracking.
- Shipping calculations, logistics integration, and invoices.
- Advanced stock management (automatic stock decrement, reservations).
- Email/SMS notifications, reviews/ratings, multi‑language support, native mobile apps.

---

### 3. Key Functional Requirements

- **Authentication**
  - Register new users with validation and unique email constraint.
  - Hash passwords using BCrypt before storing.
  - Login endpoint validates credentials and returns basic user profile (name, email, role).
  - Web app signs in users using cookies with name/email/role claims.

- **Plant Management**
  - API endpoints to list all plants and get plant by ID (404 when not found).
  - Admin‑only operations to create, update, and delete plants.
  - When creating/updating via dashboard, optional JPG/JPEG image is uploaded, saved under `wwwroot/images`, and the plant’s `ImageUrl` is updated.

- **Cart & Orders**
  - Retrieve cart items for a user, including plant name, price, image, quantity, and line total.
  - Add to cart: if same user + plant exists, increase quantity; otherwise create new row.
  - Remove from cart by cart item ID with appropriate not‑found handling.
  - Checkout endpoint:
    - Validates that cart is not empty.
    - Accepts address details and payment method text.
    - Creates an `Order` with related `OrderItem` entries and total amount, then clears the cart.
  - Endpoint to fetch all orders for a user (returns empty list if none).

- **Contact & Admin Dashboard**
  - Contact form submits data to API; API saves to `Contacts` table.
  - Web app shows success or error messages (including when API is unreachable).
  - Admin dashboard shows plant list and supports create/edit/delete actions; shows clear error text if API operations fail.

---

### 4. Technology Stack (Detailed)

#### 4.1 Platform & Runtime

- **.NET Runtime**
  - Target Framework: **.NET 10.0** (`net10.0`) across:
    - `MomGarden.API` (API backend)
    - `MomsGarden.Web` (MVC web app)
    - `MomsGardenApiTest` (test project)
  - **SDKs:** `Microsoft.NET.Sdk.Web` for web/API projects, `Microsoft.NET.Sdk` for the test project.

#### 4.2 Backend API (`MomGarden.API`)

- **Core Framework**
  - **ASP.NET Core Web API** (controllers + attribute routing).
  - **Implicit usings** and **nullable reference types** enabled.

- **Data Access**
  - **Entity Framework Core** – `Microsoft.EntityFrameworkCore` **v10.0.3**.
  - `AppDbContext` for EF Core DbContext.
  - SQL Server provider via connection string `DefaultConnection`.

- **Security & Auth**
  - **BCrypt.Net-Next v4.1.0** – for password hashing (`PasswordHash` field on `Users` table).

- **Logging**
  - **Serilog.AspNetCore v10.0.0** – integration with ASP.NET Core logging pipeline.
  - **Serilog.Sinks.Console v6.1.1** – logs to console.
  - **Serilog.Sinks.MSSqlServer v9.0.3** – logs to SQL Server `Logs` table.

- **API Documentation**
  - **Swashbuckle.AspNetCore v10.1.4** – automatic Swagger/OpenAPI generation and UI.

- **Testing Support**
  - **Microsoft.AspNetCore.Mvc.Testing v10.0.3** – support for integration-style testing of the API.

#### 4.3 Web App (`MomsGarden.Web`)

- **Framework**
  - **ASP.NET Core MVC** (`Microsoft.NET.Sdk.Web`) with:
    - Razor Views.
    - Controllers for Home, Account, Admin, etc.
  - **Static file hosting** via `wwwroot` (including `/images` for plant images).

- **Client-side libraries & assets**
  - **Bootstrap** (CSS & JS) under `wwwroot/lib/bootstrap` – layout, grid, and UI components.
  - **jQuery** (`wwwroot/lib/jquery` + CDN reference) – DOM manipulation and client-side logic.
  - **jQuery Validation & jQuery Validation Unobtrusive** under `wwwroot/lib/jquery-validation*` – client-side form validation.
  - **Custom CSS** in `wwwroot/css` – e.g. `site.css`, `style.css`, `checkout.css`, `cart.css`, `plant.css`, `profile.css`, `dashboard.css`, `Auth.css` for page-specific styling.
  - **Custom JavaScript** in `wwwroot/js` – e.g. `script.js`, `api.js`, `checkout.js`, `cart.js`, `plants.js`, `profile.js`, `dashboard.js` for page behavior and API calls.

- **Authentication & Authorization**
  - Cookie-based auth using **`CookieAuthenticationDefaults.AuthenticationScheme`**.
  - Authorization attributes (e.g., `[Authorize(Roles = "Admin")]`) for admin dashboard.
  - Uses **BCrypt.Net-Next v4.1.0** package (same as API, though hashing is primarily in API).

- **HTTP Client**
  - **`IHttpClientFactory`** for creating `HttpClient` instances.
  - Web app calls API endpoints (e.g., `http://localhost:5134/api/`) using JSON payloads.

- **Diagnostics & Logging**
  - **Serilog.AspNetCore v10.0.0**, **Serilog.Sinks.Console v6.1.1**, **Serilog.Sinks.MSSqlServer v9.0.3** – same logging stack as API wired into the web app.

- **Testing Support**
  - **Microsoft.AspNetCore.Mvc.Testing v10.0.3** available as a reference to support integration testing patterns if needed.

#### 4.4 Test Project (`MomsGardenApiTest`)

- **Test Framework**
  - **xUnit v2.9.3** – primary unit/integration test framework.
  - **xunit.runner.visualstudio v3.1.4** – Visual Studio test runner integration.

- **Test SDK & Coverage**
  - **Microsoft.NET.Test.Sdk v17.14.1** – test host and infrastructure.
  - **coverlet.collector v6.0.4** – code coverage collection.

- **ASP.NET Core Testing**
  - **Microsoft.AspNetCore.Mvc.Testing v10.0.3** – provides test server and helpers for testing the API.

---

### 5. Data & Integration (Summary)

- **Database:** Microsoft SQL Server using EF Core migrations.  
- **Main Tables:** `Users`, `Plants`, `Carts`, `Contacts`, `Orders`, `OrderItems`, `Logs`.  
- **Integration Pattern:** `MomsGarden.Web` calls `MomGarden.API` over HTTP/JSON using `HttpClient`; CORS policy `AllowFrontend` allows the web origin to access the API; images are stored under `wwwroot/images` and referenced via URL in plant data.

