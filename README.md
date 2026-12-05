# Clinic Appointment Booking System

A **full-stack Clinic Appointment Booking System** built with simple, beginner-friendly technologies:

- **Backend:** ASP.NET Core 8 Web API (**C#**), Entity Framework Core, **Microsoft SQL Server** (`ClinicDb`), and Swagger.
- **Frontend:** Pure **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frontend frameworks).

---

## Documentation & Diagrams

- 📄 **Database Schema:** [`docs/SCHEMA.md`](./docs/SCHEMA.md)
- 🗄️ **Entity-Relationship Diagram (ERD):** [`docs/ERD.md`](./docs/ERD.md)
- 📐 **UML Diagrams & Entity-Function Tables:** [`docs/UML.md`](./docs/UML.md)
- 💾 **SQL Server Setup Script:** [`Backend/Database/ClinicDb.sql`](./Backend/Database/ClinicDb.sql)

---

## Features

### Patient Features
- Browse clinic information and Cairo branch locations (`index.html`).
- Search doctors by name (`search.html`).
- Book appointments online with instant confirmation (`book.html`).
- Send direct inquiries/messages to any chosen specialist (`contact.html`).

### Doctor Portal Features
- **Register:** `/doctor/register.html` (direct URL, no public navbar).
- **Login:** `/doctor/login.html` using username or email + password.
- **Live Dashboard:** `/doctor/dashboard.html` displaying scheduled appointments and patient messages with **5-second live auto-refresh**.

---

## How to Run Locally

### 1. Database Setup (SQL Server)
Run [`Backend/Database/ClinicDb.sql`](./Backend/Database/ClinicDb.sql) in SQL Server Management Studio (SSMS) or via `sqlcmd`:
```powershell
sqlcmd -S .\SQLEXPRESS -E -i Backend\Database\ClinicDb.sql
```
*(The backend also auto-creates and seeds `ClinicDb` on startup if it does not exist.)*

### 2. Run the Backend API
```powershell
cd Backend
dotnet run --launch-profile http
```
- API runs at `http://localhost:5289`
- Swagger UI at `http://localhost:5289/doc`

### 3. Run the Frontend
Open `Frontend/` with VS Code **Live Server** or any static HTTP server:
```powershell
cd Frontend
python -m http.server 5500 --bind 127.0.0.1
```
- Open `http://127.0.0.1:5500/index.html`
