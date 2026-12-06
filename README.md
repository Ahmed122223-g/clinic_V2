<div align="center">

# 🏥 Clinic Appointment Booking System

**A Full-Stack Healthcare Scheduling & Doctor Portal Platform**

[![.NET](https://img.shields.io/badge/.NET-8.0-512BD4?style=for-the-badge&logo=dotnet&logoColor=white)](https://dotnet.microsoft.com/)
[![C#](https://img.shields.io/badge/C%23-ASP.NET_Core_Web_API-239120?style=for-the-badge&logo=csharp&logoColor=white)](https://learn.microsoft.com/en-us/aspnet/core/)
[![SQL Server](https://img.shields.io/badge/Database-Microsoft_SQL_Server-CC2927?style=for-the-badge&logo=microsoftsqlserver&logoColor=white)](https://www.microsoft.com/sql-server)
[![HTML5](https://img.shields.io/badge/Frontend-HTML5_%7C_CSS3_%7C_Vanilla_JS-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/)
[![Swagger](https://img.shields.io/badge/API_Docs-Swagger_OpenAPI-85EA2D?style=for-the-badge&logo=swagger&logoColor=black)](https://swagger.io/)

*Streamlining clinic appointment booking, specialist discovery, and real-time doctor-patient communication.*

---

[Overview](#-overview) •
[Architecture](#-system-architecture) •
[Features](#-key-features) •
[Documentation](#-documentation--diagrams) •
[API Reference](#-api-endpoints-overview) •
[Setup Guide](#-local-setup--installation)

</div>

---

## 📌 Overview

The **Clinic Appointment Booking System** is a decoupled full-stack web application designed to digitize clinic workflows across multiple medical branches. It bridges the gap between **patients** seeking timely medical consultations and **doctors** managing daily schedules and patient inquiries through an isolated, real-time portal.

### 🎯 Core Objectives
- Eliminate manual phone-booking bottlenecks and scheduling overlaps.
- Provide instant specialist discovery by name, speciality, and clinic branch.
- Deliver direct patient inquiries straight to the selected doctor's inbox.
- Maintain strict separation between the public patient interface and the private doctor portal.

---

## 🏗 System Architecture

The system follows a clean **3-Tier Decoupled Architecture**:

```text
┌────────────────────────────────────┐
│        Presentation Tier           │
│  HTML5 + CSS3 + Vanilla JavaScript │
│  (Public Portal & Doctor Portal)   │
└─────────────────┬──────────────────┘
                  │ HTTP / REST (JSON)
                  ▼
┌────────────────────────────────────┐
│         Application Tier           │
│     ASP.NET Core 8 Web API (C#)    │
│  Controllers • DTOs • EF Core 8    │
└─────────────────┬──────────────────┘
                  │ TDS / SQL
                  ▼
┌────────────────────────────────────┐
│            Data Tier               │
│   Microsoft SQL Server (ClinicDb)  │
│  7 Normalized Tables + Seed Data   │
└────────────────────────────────────┘
```

---

## ✨ Key Features

### 👤 Patient Portal (Public)
| Feature | Page | Description |
|---|---|---|
| **Clinic Overview** | `index.html` | Landing page highlighting services, 3-step booking flow, Cairo clinic branches, and interactive map. |
| **Doctor Search** | `search.html` | Real-time specialist search by first or last name with speciality, clinic branch, and direct booking link. |
| **Online Booking** | `book.html` | Smart patient matching (reuses existing patient records or registers new ones) with instant confirmation. |
| **Direct Contact** | `contact.html` | Dedicated inquiry form that routes messages directly to the chosen doctor's dashboard inbox. |

### 👨‍⚕️ Doctor Portal (Isolated & Private — No Public Navigation)
| Feature | Page | Description |
|---|---|---|
| **Doctor Registration** | `doctor/register.html` | Private registration route with speciality & clinic selection, uniqueness checks, and login link. |
| **Doctor Sign In** | `doctor/login.html` | Clean authentication supporting login via **Username or Email** + Password. |
| **Live Dashboard** | `doctor/dashboard.html` | Dual-tab workspace (**Scheduled Appointments** & **Patient Messages**) with **5-second live auto-sync**. |

---

## 📚 Documentation & Diagrams

Comprehensive engineering documentation is included in the [`docs/`](./docs) directory:

| Document | Description | Link |
|---|---|---|
| **Technical Documentation (PDF)** | Scientific & architectural project book for evaluation committees | [`docs/Clinic_System_Technical_Documentation.pdf`](./docs/Clinic_System_Technical_Documentation.pdf) |
| **Database Schema** | Detailed table definitions, SQL types, constraints, and indexes | [`docs/SCHEMA.md`](./docs/SCHEMA.md) |
| **ERD Diagram** | Visual Entity-Relationship Diagram and delete behavior rules | [`docs/ERD.md`](./docs/ERD.md) |
| **UML Diagrams** | Class, Use Case, Sequence diagrams & Entity-Function tables | [`docs/UML.md`](./docs/UML.md) |
| **SQL Server Script** | Complete DDL & DML initialization script for `ClinicDb` | [`Backend/Database/ClinicDb.sql`](./Backend/Database/ClinicDb.sql) |

---

## 📂 Project Structure

```text
Clinic-Appointment-Booking-System/
├── Backend/
│   ├── Controllers/           # 8 RESTful API Controllers (Auth, Doctors, Appointments, etc.)
│   ├── Data/                  # Entity Framework Core DataContext & Seed Data
│   ├── Database/              # SQL Server script (ClinicDb.sql)
│   ├── DTOs/                  # 13 Data Transfer Objects for validation & security
│   ├── Models/                # 7 Domain Entity Models
│   ├── appsettings.json       # SQL Server connection string configuration
│   └── Program.cs             # App startup, DI, Swagger, CORS, DB auto-init
├── Frontend/
│   ├── css/style.css          # Responsive custom stylesheet
│   ├── js/                    # Modular Vanilla JS (config, book, search, contact, doctor-*)
│   ├── doctor/                # Isolated Doctor Portal (login, register, dashboard)
│   ├── images/                # Static clinic & doctor assets
│   └── *.html                 # Public HTML5 pages (index, book, search, contact)
├── docs/                      # SCHEMA.md, ERD.md, UML.md, and PDF Technical Book
└── README.md
```

---

## 🔌 API Endpoints Overview

### Authentication & Doctor Management (`/api/Auth`, `/api/Doctors`)
| Method | Endpoint | Description |
|---|---|---|
| `POST` | `/api/Auth/doctor-login` | Authenticate doctor via username or email |
| `POST` | `/api/Auth/doctor-register` | Register a new doctor account |
| `GET` | `/api/Doctors` | Retrieve all doctors with clinic & speciality |
| `GET` | `/api/Doctors/{id}` | Retrieve a specific doctor by ID |
| `GET` | `/api/Doctors/search/{value}` | Search doctors by first or last name |
| `POST` | `/api/Doctors` | Create a doctor record |
| `PUT` | `/api/Doctors/{id}` | Update doctor details |
| `DELETE` | `/api/Doctors/{id}` | Delete doctor (blocked if appointments exist) |

### Appointments & Messages (`/api/Appointments`, `/api/ContactMessages`)
| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/Appointments/doctor/{doctorId}` | Retrieve all appointments for a specific doctor |
| `POST` | `/api/Appointments` | Book a new appointment (validates past dates & overlaps) |
| `POST` | `/api/ContactMessages` | Send an inquiry from a patient to a doctor |
| `GET` | `/api/ContactMessages/doctor/{doctorId}` | Retrieve all patient messages for a doctor |

> Interactive API testing is available via **Swagger UI** at `http://localhost:5289/doc`.

---

## 🚀 Local Setup & Installation

### Prerequisites
- [.NET 8 SDK](https://dotnet.microsoft.com/download)
- [Microsoft SQL Server](https://www.microsoft.com/sql-server) (`.\SQLEXPRESS`)
- Any static web server (VS Code **Live Server** or Python `http.server`)

### Step 1: Initialize the Database
Run the SQL script in **SSMS** or via **`sqlcmd`**:
```powershell
sqlcmd -S .\SQLEXPRESS -E -i Backend\Database\ClinicDb.sql
```
*(Note: The backend also runs `EnsureCreated()` on startup to initialize the schema automatically.)*

### Step 2: Run the Backend API
```powershell
cd Backend
dotnet run --launch-profile http
```
- **API Base URL:** `http://localhost:5289`
- **Swagger UI:** `http://localhost:5289/doc`

### Step 3: Run the Frontend
```powershell
cd Frontend
python -m http.server 5500 --bind 127.0.0.1
```
- **Patient Portal:** `http://127.0.0.1:5500/index.html`
- **Doctor Login:** `http://127.0.0.1:5500/doctor/login.html`
- **Doctor Register:** `http://127.0.0.1:5500/doctor/register.html`

---

## 🔑 Sample Doctor Credentials

| Doctor Name | Username | Email | Password |
|---|---|---|---|
| **Dr. Ahmed Khaled** | `ahmed.khaled` | `ahmed@clinic.eg` | `Doctor@123` |
| **Dr. Sara Mahmoud** | `sara.mahmoud` | `sara@clinic.eg` | `Doctor@123` |
| **Dr. Tarek El-Menyawi** | `tarek.menyawi` | `tarek@clinic.eg` | `Doctor@123` |

---

<div align="center">
  <sub>Built with clean architecture principles for reliability, clarity, and ease of maintenance.</sub>
</div>
