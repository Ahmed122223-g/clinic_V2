# Database Schema Documentation (`ClinicDb` — SQL Server)

This document describes the complete database schema for the **Clinic Appointment Booking System** running on **Microsoft SQL Server**.  
The executable SQL script is located at [`Backend/Database/ClinicDb.sql`](../Backend/Database/ClinicDb.sql).

---

## Tables Overview

| # | Table Name | Purpose | Primary Key | Foreign Keys |
|---|---|---|---|---|
| 1 | `Categories` | Visit reason types (Check Up, Follow Up, etc.) | `Id` | — |
| 2 | `Clinics` | Clinic locations and branches | `Id` | — |
| 3 | `Specialities` | Medical specialities | `Id` | — |
| 4 | `Doctors` | Registered doctors & portal credentials | `Id` | `SpecialityId`, `ClinicId` |
| 5 | `Patients` | Registered patients | `Id` | — |
| 6 | `Appointments` | Scheduled patient appointments | `Id` | `PatientId`, `ClinicId`, `CategoryId`, `DoctorId` |
| 7 | `ContactMessages` | Direct messages from patients to doctors | `Id` | `DoctorId` |

---

## Detailed Table Definitions

### 1. `Categories`
| Column | SQL Type | Constraints | Description |
|---|---|---|---|
| `Id` | `INT` | `PK, IDENTITY(1,1), NOT NULL` | Unique category identifier |
| `CategoryName` | `NVARCHAR(MAX)` | `NOT NULL` | Name of appointment category |

### 2. `Clinics`
| Column | SQL Type | Constraints | Description |
|---|---|---|---|
| `Id` | `INT` | `PK, IDENTITY(1,1), NOT NULL` | Unique clinic identifier |
| `ClinicName` | `NVARCHAR(MAX)` | `NOT NULL` | Clinic name & branch location |

### 3. `Specialities`
| Column | SQL Type | Constraints | Description |
|---|---|---|---|
| `Id` | `INT` | `PK, IDENTITY(1,1), NOT NULL` | Unique speciality identifier |
| `Title` | `NVARCHAR(MAX)` | `NOT NULL` | Medical speciality title |

### 4. `Doctors`
| Column | SQL Type | Constraints | Description |
|---|---|---|---|
| `Id` | `INT` | `PK, IDENTITY(1,1), NOT NULL` | Unique doctor identifier |
| `FirstName` | `NVARCHAR(MAX)` | `NOT NULL` | Doctor first name |
| `LastName` | `NVARCHAR(MAX)` | `NOT NULL` | Doctor last name |
| `Username` | `NVARCHAR(MAX)` | `NOT NULL` | Portal login username |
| `Email` | `NVARCHAR(MAX)` | `NOT NULL` | Portal login email |
| `Password` | `NVARCHAR(MAX)` | `NOT NULL` | Portal login password |
| `SpecialityId` | `INT` | `FK -> Specialities(Id), NOT NULL` | Doctor medical speciality |
| `ClinicId` | `INT` | `FK -> Clinics(Id), NOT NULL` | Assigned clinic branch |
| `Image` | `NVARCHAR(MAX)` | `NULL` | Profile photo URL |

### 5. `Patients`
| Column | SQL Type | Constraints | Description |
|---|---|---|---|
| `Id` | `INT` | `PK, IDENTITY(1,1), NOT NULL` | Unique patient identifier |
| `FirstName` | `NVARCHAR(MAX)` | `NOT NULL` | Patient first name |
| `LastName` | `NVARCHAR(MAX)` | `NOT NULL` | Patient last name |
| `Email` | `NVARCHAR(450)` | `NULL, UNIQUE INDEX (WHERE NOT NULL)` | Patient email address |
| `DateOfBirth` | `DATETIME2` | `NOT NULL` | Patient birth date |
| `Gender` | `NVARCHAR(MAX)` | `NULL` | Patient gender (`Male` / `Female`) |

### 6. `Appointments`
| Column | SQL Type | Constraints | Description |
|---|---|---|---|
| `Id` | `INT` | `PK, IDENTITY(1,1), NOT NULL` | Unique appointment identifier |
| `Title` | `NVARCHAR(MAX)` | `NOT NULL` | Appointment title |
| `PatientId` | `INT` | `FK -> Patients(Id), NOT NULL` | Patient who booked |
| `ClinicId` | `INT` | `FK -> Clinics(Id), NOT NULL` | Clinic where visit takes place |
| `CategoryId` | `INT` | `FK -> Categories(Id), NOT NULL` | Reason/Category of visit |
| `DoctorId` | `INT` | `FK -> Doctors(Id) ON DELETE CASCADE, NOT NULL` | Assigned doctor |
| `StartTime` | `DATETIME2` | `NOT NULL` | Scheduled date & time |
| `DurationMinutes` | `INT` | `NOT NULL (Range: 30-45)` | Duration in minutes |

### 7. `ContactMessages`
| Column | SQL Type | Constraints | Description |
|---|---|---|---|
| `Id` | `INT` | `PK, IDENTITY(1,1), NOT NULL` | Unique message identifier |
| `FirstName` | `NVARCHAR(MAX)` | `NOT NULL` | Sender first name |
| `LastName` | `NVARCHAR(MAX)` | `NOT NULL` | Sender last name |
| `Email` | `NVARCHAR(MAX)` | `NOT NULL` | Sender email |
| `Message` | `NVARCHAR(MAX)` | `NOT NULL` | Message body |
| `DoctorId` | `INT` | `FK -> Doctors(Id) ON DELETE CASCADE, NOT NULL` | Recipient doctor |
| `CreatedAt` | `DATETIME2` | `NOT NULL` | UTC timestamp when sent |
