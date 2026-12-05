# UML & Entity-Function Breakdown (`Clinic Appointment Booking System`)

This document provides a structured **UML breakdown** dividing every table/entity into its **Data Fields (Attributes)** and **Core Functions (API Operations)**, followed by visual **Class**, **Use Case**, **Sequence**, and **Architecture** diagrams.

---

## 1. Tables Breakdown (Data & Core Functions per Entity)

### 1.1 `Doctors` & `Auth`
| Data Fields (Attributes) | Core Functions (Methods / Endpoints) |
|---|---|
| `Id`, `FirstName`, `LastName`, `Username`, `Email`, `Password`, `SpecialityId`, `ClinicId`, `Image` | • `DoctorLogin(DoctorLoginDto)` — `POST /api/Auth/doctor-login`<br>• `DoctorRegister(DoctorRegisterDto)` — `POST /api/Auth/doctor-register`<br>• `GetDoctors()` — `GET /api/Doctors`<br>• `GetDoctor(id)` — `GET /api/Doctors/{id}`<br>• `SearchDoctors(name)` — `GET /api/Doctors/search/{name}` |

### 1.2 `Appointments`
| Data Fields (Attributes) | Core Functions (Methods / Endpoints) |
|---|---|
| `Id`, `Title`, `PatientId`, `ClinicId`, `CategoryId`, `DoctorId`, `StartTime`, `DurationMinutes` | • `GetAppointments()` — `GET /api/Appointments`<br>• `GetAppointment(id)` — `GET /api/Appointments/{id}`<br>• `GetDoctorAppointments(doctorId)` — `GET /api/Appointments/doctor/{doctorId}`<br>• `PostAppointment(AppointmentCreateDto)` — `POST /api/Appointments`<br>• `PutAppointment(id, AppointmentUpdateDto)` — `PUT /api/Appointments/{id}`<br>• `DeleteAppointment(id)` — `DELETE /api/Appointments/{id}` |

### 1.3 `ContactMessages`
| Data Fields (Attributes) | Core Functions (Methods / Endpoints) |
|---|---|
| `Id`, `FirstName`, `LastName`, `Email`, `Message`, `DoctorId`, `CreatedAt` | • `SendMessage(ContactMessageCreateDto)` — `POST /api/ContactMessages`<br>• `GetDoctorMessages(doctorId)` — `GET /api/ContactMessages/doctor/{doctorId}`<br>• `GetMessage(id)` — `GET /api/ContactMessages/{id}`<br>• `DeleteMessage(id)` — `DELETE /api/ContactMessages/{id}` |

### 1.4 `Patients`
| Data Fields (Attributes) | Core Functions (Methods / Endpoints) |
|---|---|
| `Id`, `FirstName`, `LastName`, `Email`, `DateOfBirth`, `Gender` | • `GetPatients()` — `GET /api/Patients`<br>• `GetPatient(id)` — `GET /api/Patients/{id}`<br>• `PostPatient(PatientCreateDto)` — `POST /api/Patients`<br>• `PutPatient(id, PatientUpdateDto)` — `PUT /api/Patients/{id}`<br>• `DeletePatient(id)` — `DELETE /api/Patients/{id}` |

### 1.5 `Clinics`, `Specialities`, & `Categories`
| Entity | Data Fields (Attributes) | Core Functions (Methods / Endpoints) |
|---|---|---|
| `Clinics` | `Id`, `ClinicName` | `GetClinics()`, `GetClinic(id)`, `PostClinic()`, `PutClinic()`, `DeleteClinic()` |
| `Specialities` | `Id`, `Title` | `GetSpecialities()`, `GetSpeciality(id)`, `PostSpeciality()`, `PutSpeciality()`, `DeleteSpeciality()` |
| `Categories` | `Id`, `CategoryName` | `GetCategories()`, `GetCategory(id)`, `PostCategory()`, `PutCategory()`, `DeleteCategory()` |

---

## 2. UML Class Diagram

```mermaid
classDiagram
    class Clinic {
        +int Id
        +string ClinicName
        +ICollection~Doctor~ Doctors
        +ICollection~Appointment~ Appointments
    }

    class Speciality {
        +int Id
        +string Title
        +ICollection~Doctor~ Doctors
    }

    class Category {
        +int Id
        +string CategoryName
        +ICollection~Appointment~ Appointments
    }

    class Doctor {
        +int Id
        +string FirstName
        +string LastName
        +string Username
        +string Email
        +string Password
        +int SpecialityId
        +int ClinicId
        +string Image
        +ICollection~Appointment~ Appointments
        +ICollection~ContactMessage~ ContactMessages
    }

    class Patient {
        +int Id
        +string FirstName
        +string LastName
        +string Email
        +DateTime DateOfBirth
        +string Gender
        +ICollection~Appointment~ Appointments
    }

    class Appointment {
        +int Id
        +string Title
        +int PatientId
        +int ClinicId
        +int CategoryId
        +int DoctorId
        +DateTime StartTime
        +int DurationMinutes
    }

    class ContactMessage {
        +int Id
        +string FirstName
        +string LastName
        +string Email
        +string Message
        +int DoctorId
        +DateTime CreatedAt
    }

    class AuthController {
        -DataContext _context
        +DoctorLogin(DoctorLoginDto dto)
        +DoctorRegister(DoctorRegisterDto dto)
    }

    class AppointmentsController {
        -DataContext _dataContext
        +GetAppointments()
        +GetAppointment(int id)
        +GetDoctorAppointments(int doctorId)
        +PostAppointment(AppointmentCreateDto dto)
    }

    class ContactMessagesController {
        -DataContext _context
        +SendMessage(ContactMessageCreateDto dto)
        +GetMessage(int id)
        +GetDoctorMessages(int doctorId)
        +DeleteMessage(int id)
    }

    Speciality "1" --> "0..*" Doctor : specializes
    Clinic "1" --> "0..*" Doctor : employs
    Clinic "1" --> "0..*" Appointment : hosts
    Category "1" --> "0..*" Appointment : classifies
    Doctor "1" --> "0..*" Appointment : attends
    Patient "1" --> "0..*" Appointment : books
    Doctor "1" --> "0..*" ContactMessage : receives

    AuthController ..> Doctor : authenticates / registers
    AppointmentsController ..> Appointment : manages
    ContactMessagesController ..> ContactMessage : manages
```

---

## 3. Use Case Diagram

```mermaid
flowchart LR
    Patient(("Patient"))
    Doctor(("Doctor"))

    subgraph System["Clinic Appointment Booking System"]
        UC1["Browse Home & Clinic Info"]
        UC2["Search Doctors by Name"]
        UC3["Book New Appointment"]
        UC4["Send Direct Message to Doctor"]
        UC5["Register Doctor Account"]
        UC6["Sign In to Doctor Portal"]
        UC7["View Scheduled Appointments (Live 5s Sync)"]
        UC8["View & Reply to Patient Messages"]
    end

    Patient --> UC1
    Patient --> UC2
    Patient --> UC3
    Patient --> UC4

    Doctor --> UC5
    Doctor --> UC6
    Doctor --> UC7
    Doctor --> UC8
```

---

## 4. Sequence Diagram (Booking & Live Doctor Dashboard)

```mermaid
sequenceDiagram
    actor Patient
    participant BookUI as book.html (book.js)
    participant API as Backend API
    participant DB as SQL Server (ClinicDb)
    participant DashUI as dashboard.html (doctor-dashboard.js)
    actor Doctor

    Patient->>BookUI: Fill booking form & submit
    BookUI->>API: GET /api/Patients
    API->>DB: Query Patients
    DB-->>API: Patients list
    alt Patient does not exist
        BookUI->>API: POST /api/Patients
        API->>DB: INSERT Patient
        DB-->>API: Created Patient (Id)
    end
    BookUI->>API: GET /api/Doctors/{doctorId}
    API-->>BookUI: Doctor & ClinicId
    BookUI->>API: POST /api/Appointments
    API->>DB: INSERT Appointment
    DB-->>API: 201 Created
    API-->>BookUI: Appointment Summary
    BookUI-->>Patient: Display "Appointment Confirmed!"

    loop Every 5 Seconds (Polling)
        DashUI->>API: GET /api/Appointments/doctor/{doctorId}
        API->>DB: SELECT Appointments ORDER BY StartTime
        DB-->>API: Updated Appointments List
        API-->>DashUI: JSON Appointments
        DashUI-->>Doctor: Render New Booking Live
    end
```
