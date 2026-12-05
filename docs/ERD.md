# Entity-Relationship Diagram (ERD) — `ClinicDb`

This document visualizes the relational structure of the **SQL Server** database (`ClinicDb`) and its entity relationships.

---

## 1. Visual ERD Diagram

```mermaid
erDiagram
    SPECIALITIES ||--o{ DOCTORS : "has"
    CLINICS ||--o{ DOCTORS : "employs"
    CLINICS ||--o{ APPOINTMENTS : "hosts"
    CATEGORIES ||--o{ APPOINTMENTS : "categorizes"
    DOCTORS ||--o{ APPOINTMENTS : "attends"
    PATIENTS ||--o{ APPOINTMENTS : "books"
    DOCTORS ||--o{ CONTACT_MESSAGES : "receives"

    SPECIALITIES {
        int Id PK
        nvarchar Title
    }

    CLINICS {
        int Id PK
        nvarchar ClinicName
    }

    CATEGORIES {
        int Id PK
        nvarchar CategoryName
    }

    DOCTORS {
        int Id PK
        nvarchar FirstName
        nvarchar LastName
        nvarchar Username
        nvarchar Email
        nvarchar Password
        int SpecialityId FK
        int ClinicId FK
        nvarchar Image
    }

    PATIENTS {
        int Id PK
        nvarchar FirstName
        nvarchar LastName
        nvarchar Email UK
        datetime2 DateOfBirth
        nvarchar Gender
    }

    APPOINTMENTS {
        int Id PK
        nvarchar Title
        int PatientId FK
        int ClinicId FK
        int CategoryId FK
        int DoctorId FK
        datetime2 StartTime
        int DurationMinutes
    }

    CONTACT_MESSAGES {
        int Id PK
        nvarchar FirstName
        nvarchar LastName
        nvarchar Email
        nvarchar Message
        int DoctorId FK
        datetime2 CreatedAt
    }
```

---

## 2. Relationships & Delete Behavior

| Parent Entity | Child Entity | Cardinality | Foreign Key | On Delete Behavior |
|---|---|---|---|---|
| `Specialities` | `Doctors` | `1 : N` | `Doctors.SpecialityId` | `NoAction` |
| `Clinics` | `Doctors` | `1 : N` | `Doctors.ClinicId` | `NoAction` |
| `Clinics` | `Appointments` | `1 : N` | `Appointments.ClinicId` | `NoAction` |
| `Categories` | `Appointments` | `1 : N` | `Appointments.CategoryId` | `NoAction` |
| `Patients` | `Appointments` | `1 : N` | `Appointments.PatientId` | `NoAction` |
| `Doctors` | `Appointments` | `1 : N` | `Appointments.DoctorId` | `Cascade` |
| `Doctors` | `ContactMessages` | `1 : N` | `ContactMessages.DoctorId` | `Cascade` |

---

## 3. Indexes

- **`IX_Patients_Email`**: Unique filtered index on `Patients(Email)` where `Email IS NOT NULL` to prevent duplicate patient email accounts while allowing optional emails.
