# Back-end Development Year 2

# Cinic Appointment Booking System

## About The Project

This is a **full-stack Clinic Appointment Booking System** consisting of two main parts:

- **Backend** - A RESTful API built with **ASP.NET Core (C#)**, **Entity Framework** and a **MySQL** database.

> [!NOTE]
> See more details in **Backend/Readme.md**.

- **Frontend** - Built with **Next.js 14**, **TypeScript**, **Tailwind CSS**, and **Material UI** library, and communicates with the backend API.

> [!NOTE]
> See more details in **Frontend/clinic-app/Readme.md**.

The system allows patients to:

- Book new appointments.
- Search for doctors by first or last name.

For the demonstration purposes backend includes seed data for categories, specialities, clinics, and doctors.
If you don't want to use the seed data, check **Backend/Readme.md** for details how to remove it.

## Technologies and External Libraries

### Backend

- .NET 8 SDK
- MySQL
- ASP.NET Core with Entity Framework
- Swagger

### Frontend

- Next.js 14.x
- TypeScript
- Tailwind CSS
- Material UI (MUI)
- Jest and React Testing Framework
- Google Maps API

## How To Run The Full Application Locally

### 1. Backend setup

> [!NOTE]
> During development, the backend runs on **http://localhost:5289** (HTTP) to avoid Node.js certificate issues. HTTPS should be used in production.

1. Configure your database connection.
   Open your appsettings.json and add the connection string:

```
"ConnectionStrings": {
    "DefaultConnection": "server=localhost;database=patients;user=root;password=YOURPASSWORD"
  }
```

> [!WARNING]
> Replace YOURPASSWORD to your actual database password.

2. Navigate to the project folder:

```
cd Backend
```

3. Create Migrations:

```
dotnet ef migrations add -c DataContext Initial

dotnet ef database update
```

> [!TIP]
> If you already have migrations, you can skip the first command.

4. Run the application:

```
dotnet run
```

or, to run in a watch mode:

```
dotnet watch run
```

### 2. Frontend Setup

1. Navigate to the project folder:

```
cd "Frontend/clinic-app"
```

2. Install dependencies:

```
npm install
```

3. Set up your .env.local file (see .env.example):

```
NEXT_PUBLIC_BASE_API_URL=http://localhost:5289
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY = YOUR_GOOGLE_API_KEY
```

4. Run the application:

```
npm run dev
```

## ENDPOINTS

API documentation is automatically generated and available at: **http://localhost:5289/doc**

### Appointments

#### **GET** `/api/Appointments`

Returns a list of appointments with the related information about patient, clinic, category and doctor.

**Parameters:**
None

**Responses:**

- 200 OK - Returns the list of appointments.
- 404 Not Found - If the appointment resources are not found.

**Response body example:**

```
[
    {
        "id": 1,
        "title": "Doctor's appointment",
        "patientName": "John Smith",
        "patientId": 1,
        "clinicName": "Family Clinic",
        "clinicId": 1,
        "categoryName": "Annual Check",
        "categoryId": 1,
        "doctorName": "Miranda Bailey",
        "doctorId": 1,
        "startTime": "2026-09-12T11:30:00Z",
        "durationMinutes": 30
    }
]
```

#### **GET** `/api/Appointments/{id}`

Returns an appointment with the specified Id, including related patient, clinic, category, and doctor information.

**Parameters:**

- {id:int} - Appointment Id

**Responses:**

- 200 OK - Returns the specific appointment.
- 404 Not Found - If the appointment is not found.

**Response body example:**

```
{
    "id": 1,
    "title": "Doctor's appointment",
    "patientName": "John Smith",
    "patientId": 1,
    "clinicName": "Family Clinic",
    "clinicId": 1,
    "categoryName": "Annual Check",
    "categoryId": 1,
    "doctorName": "Miranda Bailey",
    "doctorId": 1,
    "startTime": "2026-09-12T11:30:00Z",
    "durationMinutes": 30
}
```

#### **POST** `/api/Appointments`

Creates an appointment with the related information about patient, clinic, category and doctor.

**Parameters:**
None

**Responses:**

- 201 Created - Returns the newly created appointment.
- 400 Bad Request - Invalid request: invalid model state, past date, overlaps, or missing foreign key.

**Sample request:**

```
{
    "title": "Doctor's appointment",
    "patientId": 1,
    "clinicId": 1,
    "categoryId": 1,
    "doctorId": 1,
    "startTime": "2026-09-12T11:30:00Z",
    "durationMinutes": 30
}
```

**Response body example:**

```
{
    "id": 1,
    "title": "Doctor's appointment",
    "patientName": "John Smith",
    "patientId": 1,
    "clinicName": "Family Clinic",
    "clinicId": 1,
    "categoryName": "Annual Check",
    "categoryId": 1,
    "doctorName": "Miranda Bailey",
    "doctorId": 1,
    "startTime": "2026-09-12T11:30:00Z",
    "durationMinutes": 30
}
```

#### **PUT** `/api/Appointments/{id}`

Updates an appointment with the specified Id.

**Parameters:**

- {id:int} - Appointment Id

**Responses:**

- 204 No Content - Appointment updated successfully.
- 400 Bad Request - Invalid request: mismatched id or invalid values.
- 404 Not Found - If the appointment resource is not found.

**Sample request:**

```
{
    "id": 1,
    "title": "Doctor's appointment",
    "patientId": 1,
    "clinicId": 1,
    "categoryId": 1,
    "doctorId": 1,
    "startTime": "2026-09-12T11:30:00Z",
    "durationMinutes": 30
}

```

#### **DELETE** `/api/Appointments/{id}`

Deletes an appointment with the specified id.

**Parameters:**

- {id:int} - Appointment Id

**Responses:**

- 204 No Content - Appointment deleted successfully.
- 404 Not Found - If the appointment resource is not found.

### Categories

#### **GET** `/api/Categories`

Retrieves all categories.

**Parameters:**
None

**Responses:**

- 200 OK - Returns the list of categories.
- 404 Not Found - If the category resources are not found.

**Response body example:**

```
[
    {
        "id": 1,
        "categoryName": "Annual Check"
    }
]
```

#### **GET** `/api/Categories/{id}`

Retrieves a category with the specified Id.

**Parameters:**

- {id:int} - Category Id

**Responses:**

- 200 OK - Returns the specific category.
- 404 Not Found - If the category resource is not found.

**Response body example:**

```
{
    "id": 1,
    "categoryName": "Annual Check"
}
```

#### **POST** `/api/Categories`

Creates a new category.

**Parameters:**
None

**Responses:**

- 201 Created - Returns the newly created category.
- 400 Bad Request - If the category is null or already exists.

**Sample request:**

```
{
    "categoryName": "Annual Check"
}
```

**Response body example:**

```
{
    "id": 1,
    "categoryName": "Annual Check"
}
```

#### **PUT** `/api/Categories/{id}`

Updates a category with the specified Id.

**Parameters:**

- {id:int} - Category Id

**Responses:**

- 204 No Content - Category updated successfully.
- 400 Bad Request - Invalid request: mismatched id or invalid values.
- 404 Not Found - If the category resource is not found.

**Sample request:**

```
{
    "id": 1,
    "categoryName": "Updated Annual Check"
}
```

#### **DELETE** `/api/Categories/{id}`

Deletes a category with the specified id.

**Parameters:**

- {id:int} - Category Id

**Responses:**

- 204 No Content - Category deleted successfully.
- 404 Not Found - If the category resource is not found.

### Clinics

#### **GET** `/api/Clinics`

Retrieves a list of all clinics.

**Parameters:**
None

**Responses:**

- 200 OK - Returns the list of clinics.
- 404 Not Found - If the clinic resources are not found.

**Response body example:**

```
[
    {
        "id": 1,
        "clinicName": "Family Clinic"
    }
]
```

#### **GET** `/api/Clinics/{id}`

Returns a clinic with the specified Id.

**Parameters:**

- {id:int} - Clinic Id

**Responses:**

- 200 OK - Returns the specific clinic.
- 404 Not Found - If the category is not found.

**Response body example:**

```
{
    "id": 1,
    "clinicName": "Family Clinic"
}

```

#### **POST** `/api/Clinics`

Creates a new clinic.

**Parameters:**
None

**Responses:**

- 201 Created - Returns the newly created clinic.
- 400 Bad Request - Invalid input.

**Sample request:**

```
{
    "clinicName": "Family Clinic"
}
```

**Response body example:**

```
{
    "id": 1,
    "clinicName": "Family Clinic"
}
```

#### **PUT** `/api/Clinics/{id}`

Updates a clinic with the specified Id.

**Parameters:**

- {id:int} - Clinic Id

**Responses:**

- 204 No Content - Clinic updated successfully.
- 400 Bad Request - Invalid request: mismatched id or invalid values.
- 404 Not Found - If the clinic resource is not found.

**Sample request:**

```
{
    "id": 1,
    "clinicName": "Updated Family Clinic"
}
```

#### **DELETE** `/api/Clinics/{id}`

Deletes a clinic with the specified Id.

**Parameters:**

- {id:int} - Clinic Id

**Responses:**

- 204 No Content - Clinic deleted successfully.
- 404 Not Found - If the clinic resource is not found.

### Doctors

#### **GET** `/api/Doctors`

Returns a list of all doctors with the related appointment information.

**Parameters:**
None

**Responses:**

- 200 OK - Returns the list of doctors.
- 404 Not Found - If the doctor resources are not found.

**Response body example:**

```
[
    {
        "id": 1,
        "fullName": "Miranda Bailey",
        "speciality": "General Surgeon",
        "clinicName": "Family Clinic",
        "clinicId": 1,
        "doctorAppointments": [
        {
            "id": 1,
            "title": "Doctor's appointment",
            "patientName": "John Smith",
            "patientId": 1,
            "clinicName": "Family Clinic",
            "clinicId": 1,
            "categoryName": "Annual Check",
            "categoryId": 1,
            "doctorName": "Miranda Bailey",
            "doctorId": 1,
            "startTime": "2026-09-24T05:00:02",
            "durationMinutes": 15
            }
        ]
    }
]
```

#### **GET** `/api/Doctors/{id}`

Returns a doctor with the specified Id, including related appointment information.

**Parameters:**

- {id:int} - Doctor Id

**Responses:**

- 200 OK - Returns the specific doctor.
- 404 Not Found - If the doctor resource is not found.

**Response body example:**

```
{
    "id": 1,
    "fullName": "Miranda Bailey",
    "speciality": "General Surgeon",
    "clinicName": "Family Clinic",
    "clinicId": 1,
    "doctorAppointments": [
    {
        "id": 1,
        "title": "Doctor's appointment",
        "patientName": "John Smith",
        "patientId": 1,
        "clinicName": "Family Clinic",
        "clinicId": 1,
        "categoryName": "Annual Check",
        "categoryId": 1,
        "doctorName": "Miranda Bailey",
        "doctorId": 1,
        "startTime": "2026-09-24T05:00:02",
        "durationMinutes": 15
        }
    ]
}
```

#### **POST** `/api/Doctors`

Creates a new doctor.

**Parameters:**
None

**Responses:**

- 201 Created - Returns the newly created doctor.
- 400 Bad Request - Invalid input.

**Sample request:**

```
{
    "firstName": "Miranda",
    "lastName": "Bailey",
    "clinicId": 1,
    "specialityId": 4
}
```

**Response body example:**

```
{
    "id": 1,
    "firstName": "Miranda",
    "lastName": "Bailey",
    "speciality": "General Surgeon",
    "clinicName": "Family Clinic",
    "clinicId": 1,
    "doctorAppointments": []
}
```

#### **PUT** `/api/Doctors/{id}`

Updates a doctor with the specified Id.

**Parameters:**

- {id:int} - Doctor Id

**Responses:**

- 204 No Content - Doctor updated successfully.
- 400 Bad Request - Invalid request: mismatched id or invalid values.
- 404 Not Found - If the doctor resource is not found.

**Sample request:**

```
{
    "id": 1,
    "firstName": "Miranda",
    "lastName": "Bailey",
    "specialityId": 2,
    "clinicId": 1
}
```

#### **DELETE** `/api/Doctors/{id}`

Deletes a doctor with the specified Id.

**Parameters:**

- {id:int} - Doctor Id

**Responses:**

- 204 No Content - Doctor deleted successfully.
- 404 Not Found - If the doctor resource is not found.

#### **GET** `/api/Doctors/search/{value}`

Searches doctors by first or last name.

**Parameters:**

- {value} - Doctor's first or last name

**Responses:**

- 200 OK - Returns matching doctors.
- 400 Bad Request - If the search value is empty or null.
- 404 Not Found - If no doctors match.

### Patients

#### **GET** `/api/Patients`

Retrieves a list of all patients with the related information about appointments.

**Parameters:**
None

**Responses:**

- 200 OK - Returns the list of patients.
- 404 Not Found - If the patient resources are not found.

**Response body example:**

```
[
    {
        "id": 1,
        "firstName": "John",
        "lastName": "Smith",
        "email": "john@example.com",
        "dateOfBirth": "1994-10-12",
        "gender": "Male",
        "patientAppointments": [
        {
            "id": 1,
            "title": "Doctor's appointment",
            "patientName": "John Smith",
            "patientId": 1,
            "clinicName": "Family Clinic",
            "clinicId": 1,
            "categoryName": "Annual Check",
            "categoryId": 1,
            "doctorName": "Miranda Bailey",
            "doctorId": 1,
            "startTime": "2026-09-24T05:00:02",
            "durationMinutes": 15
            }
        ]
    }
]
```

#### **GET** `/api/Patients/{id}`

Retrieves a patient with the specified Id, including related appointment information.

**Parameters:**

- {id:int} - Patient Id

**Responses:**

- 200 OK - Returns the specific patient.
- 404 Not Found - If the patient resource is not found.

**Response body example:**

```
{
    "id": 1,
    "firstName": "John",
    "lastName": "Smith",
    "email": "john@example.com",
    "dateOfBirth": "1994-10-12",
    "gender": "Male",
    "patientAppointments": [
    {
        "id": 1,
        "title": "Doctor's appointment",
        "patientName": "John Smith",
        "patientId": 1,
        "clinicName": "Family Clinic",
        "clinicId": 1,
        "categoryName": "Annual Check",
        "categoryId": 1,
        "doctorName": "Miranda Bailey",
        "doctorId": 1,
        "startTime": "2026-09-24T05:00:02",
        "durationMinutes": 15
        }
    ]
}
```

#### **POST** `/api/Patients`

Creates a new patient.

**Parameters:**
None

**Optional fields:**

- email (string)
- gender (string)

**Responses:**

- 201 Created - Returns the newly created patient.
- 400 Bad Request - Invalid input.

**Sample request:**

```
{
    "firstName": "John",
    "lastName": "Smith",
    "email": "john@example.com",
    "dateOfBirth": "1994-10-12"
}
```

**Response body example:**

```
{
    "id": 1,
    "firstName": "John",
    "lastName": "Smith",
    "email": "john@example.com",
    "dateOfBirth": "1994-10-12",
    "gender": "",
    "patientAppointments": []
}
```

#### **PUT** `/api/Patients/{id}`

Updates a patient with the specified Id.

**Parameters:**

- {id:int} - Patient Id

**Optional fields:**

- email (string)
- gender (string)

**Responses:**

- 204 No Content - Patient updated successfully.
- 400 Bad Request - Invalid request: mismatched id or invalid values.
- 404 Not Found - If the patient resource is not found.

**Sample request:**

```
{
    "id": 1,
    "firstName": "John",
    "lastName": "Smith",
    "email": "john@example.com",
    "dateOfBirth": "1994-10-12"
}
```

#### **DELETE** `/api/Patients/{id}`

Deletes a patient with the specified Id.

**Parameters:**

- {id:int} - Patient Id

**Responses:**

- 204 No Content - Patient deleted successfully.
- 404 Not Found - If the patient resource is not found.

### Specialities

#### **GET** `/api/Specialities`

Returns a list of all specialities.

**Parameters:**
None

**Responses:**

- 200 OK - Returns the list of specialities.
- 404 Not Found - If the speciality resources are not found.

**Response body example:**

```
[
    {
        "id": 1,
        "title": "Pediatrics"
    }
]
```

#### **GET** `/api/Specialities/{id}`

Returns a speciality with the specified Id.

**Parameters:**

- {id:int} - Speciality Id

**Responses:**

- 200 OK - Returns the specific speciality.
- 404 Not Found - If the speciality resource is not found.

**Response body example:**

```
{
    "id": 1,
    "title": "Pediatrics"
}
```

#### **POST** `/api/Specialities`

Creates a new speciality.

**Parameters:**
None

**Responses:**

- 201 Created - Returns the newly created speciality.
- 400 Bad Request - Invalid input.

**Sample request:**

```
{
   "title": "Pediatrics"
}
```

**Response body example:**

```
{
    "id": 1,
    "title": "Pediatrics"
}
```

#### **PUT** `/api/Specialities/{id}`

Updates a speciality with the specified Id.

**Parameters:**

- {id:int} - Speciality Id

**Responses:**

- 204 No Content - Speciality updated successfully.
- 400 Bad Request - Invalid request: mismatched id or invalid values.
- 404 Not Found - If the speciality resource is not found.

**Sample request:**

```
{
    "id": 1,
    "title": "Family medicine"
}
```

#### **DELETE** `/api/Specialities/{id}`

Deletes a speciality with the specified Id.

**Parameters:**

- {id:int} - Speciality Id

**Responses:**

- 204 No Content - Speciality deleted successfully.
- 404 Not Found - If the speciality resource is not found.

### REFERENCES

AI assistance was used for general guidance on setting up CORS policies and understanding communication specifics between the .NET and Next.js applications.

### Future Steps

The application can be ehanced with the following:

- Authentication and authrorization:
  Ensuring the privacy and security of medical information is essential. Authentication and role-based acccess will allow only authorized doctors to see patient's data and appointments, while patients will have access only to their own medical history. Dynamic access control can also improve the user exprerience by customising vews to each user's role.
- Notifications and Subscriptions:
  Patients could subscribe for the clinic updates or receive reminders for upcoming appointments, follow-ups, and recommended annual checkups.
- Reporting Capabilities:
  The System could deliver dedictaed dashboards and reports tailored for clinics, doctors and to monitor the overall patient flow.
- Gender Validation:
  While a gender enum was partially implemented for stronger validation, it was not fully used due to the current requirements. Future improvements could include implementing gender enumumeration in the backend, ensuring consistent validation on both frontend and backend.
