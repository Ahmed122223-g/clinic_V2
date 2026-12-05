-- ============================================================
-- Clinic Appointment Booking System - SQL Server Script
-- ============================================================

SET ANSI_NULLS ON;
SET QUOTED_IDENTIFIER ON;
GO

IF NOT EXISTS (SELECT name FROM sys.databases WHERE name = N'ClinicDb')
BEGIN
    CREATE DATABASE [ClinicDb];
END
GO

USE [ClinicDb];
GO

-- ============================================================
-- 1. جدول فئات الكشوفات (Categories)
-- ============================================================
IF OBJECT_ID(N'dbo.Categories', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[Categories] (
        [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        [CategoryName] NVARCHAR(MAX) NOT NULL
    );
END
GO

-- ============================================================
-- 2. جدول العيادات (Clinics)
-- ============================================================
IF OBJECT_ID(N'dbo.Clinics', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[Clinics] (
        [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        [ClinicName] NVARCHAR(MAX) NOT NULL
    );
END
GO

-- ============================================================
-- 3. جدول التخصصات الطبية (Specialities)
-- ============================================================
IF OBJECT_ID(N'dbo.Specialities', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[Specialities] (
        [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        [Title] NVARCHAR(MAX) NOT NULL
    );
END
GO

-- ============================================================
-- 4. جدول الأطباء (Doctors)
-- ============================================================
IF OBJECT_ID(N'dbo.Doctors', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[Doctors] (
        [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        [FirstName] NVARCHAR(MAX) NOT NULL,
        [LastName] NVARCHAR(MAX) NOT NULL,
        [Username] NVARCHAR(MAX) NOT NULL,
        [Email] NVARCHAR(MAX) NOT NULL,
        [Password] NVARCHAR(MAX) NOT NULL,
        [SpecialityId] INT NOT NULL,
        [ClinicId] INT NOT NULL,
        [Image] NVARCHAR(MAX) NULL,
        CONSTRAINT [FK_Doctors_Specialities_SpecialityId] FOREIGN KEY ([SpecialityId]) REFERENCES [dbo].[Specialities]([Id]),
        CONSTRAINT [FK_Doctors_Clinics_ClinicId] FOREIGN KEY ([ClinicId]) REFERENCES [dbo].[Clinics]([Id])
    );
END
GO

-- ============================================================
-- 5. جدول المرضى (Patients)
-- ============================================================
IF OBJECT_ID(N'dbo.Patients', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[Patients] (
        [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        [FirstName] NVARCHAR(MAX) NOT NULL,
        [LastName] NVARCHAR(MAX) NOT NULL,
        [Email] NVARCHAR(450) NULL,
        [DateOfBirth] DATETIME2 NOT NULL,
        [Gender] NVARCHAR(MAX) NULL
    );

    CREATE UNIQUE INDEX [IX_Patients_Email] ON [dbo].[Patients]([Email]) WHERE [Email] IS NOT NULL;
END
GO

-- ============================================================
-- 6. جدول المواعيد والحجوزات (Appointments)
-- ============================================================
IF OBJECT_ID(N'dbo.Appointments', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[Appointments] (
        [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        [Title] NVARCHAR(MAX) NOT NULL,
        [PatientId] INT NOT NULL,
        [ClinicId] INT NOT NULL,
        [CategoryId] INT NOT NULL,
        [DoctorId] INT NOT NULL,
        [StartTime] DATETIME2 NOT NULL,
        [DurationMinutes] INT NOT NULL,
        CONSTRAINT [FK_Appointments_Patients_PatientId] FOREIGN KEY ([PatientId]) REFERENCES [dbo].[Patients]([Id]),
        CONSTRAINT [FK_Appointments_Clinics_ClinicId] FOREIGN KEY ([ClinicId]) REFERENCES [dbo].[Clinics]([Id]),
        CONSTRAINT [FK_Appointments_Categories_CategoryId] FOREIGN KEY ([CategoryId]) REFERENCES [dbo].[Categories]([Id]),
        CONSTRAINT [FK_Appointments_Doctors_DoctorId] FOREIGN KEY ([DoctorId]) REFERENCES [dbo].[Doctors]([Id]) ON DELETE CASCADE
    );
END
GO

-- ============================================================
-- 7. جدول رسائل المرضى للأطباء (ContactMessages)
-- ============================================================
IF OBJECT_ID(N'dbo.ContactMessages', N'U') IS NULL
BEGIN
    CREATE TABLE [dbo].[ContactMessages] (
        [Id] INT IDENTITY(1,1) NOT NULL PRIMARY KEY,
        [FirstName] NVARCHAR(MAX) NOT NULL,
        [LastName] NVARCHAR(MAX) NOT NULL,
        [Email] NVARCHAR(MAX) NOT NULL,
        [Message] NVARCHAR(MAX) NOT NULL,
        [DoctorId] INT NOT NULL,
        [CreatedAt] DATETIME2 NOT NULL,
        CONSTRAINT [FK_ContactMessages_Doctors_DoctorId] FOREIGN KEY ([DoctorId]) REFERENCES [dbo].[Doctors]([Id]) ON DELETE CASCADE
    );
END
GO

-- ============================================================
-- إدخال البيانات الأولية (Seed Data)
-- ============================================================

-- Categories
IF NOT EXISTS (SELECT 1 FROM [dbo].[Categories])
BEGIN
    SET IDENTITY_INSERT [dbo].[Categories] ON;
    INSERT INTO [dbo].[Categories] ([Id], [CategoryName]) VALUES
    (1, N'General Check Up'),
    (2, N'Follow Up Consultation'),
    (3, N'Urgent Care'),
    (4, N'Specialized Consultation');
    SET IDENTITY_INSERT [dbo].[Categories] OFF;
END
GO

-- Specialities
IF NOT EXISTS (SELECT 1 FROM [dbo].[Specialities])
BEGIN
    SET IDENTITY_INSERT [dbo].[Specialities] ON;
    INSERT INTO [dbo].[Specialities] ([Id], [Title]) VALUES
    (1, N'Internal Medicine & Gastroenterology'),
    (2, N'Cardiology'),
    (3, N'Orthopedic Surgery'),
    (4, N'Dermatology & Cosmetology'),
    (5, N'Ophthalmology'),
    (6, N'Pediatrics'),
    (7, N'Dentistry'),
    (8, N'Neurology');
    SET IDENTITY_INSERT [dbo].[Specialities] OFF;
END
GO

-- Clinics
IF NOT EXISTS (SELECT 1 FROM [dbo].[Clinics])
BEGIN
    SET IDENTITY_INSERT [dbo].[Clinics] ON;
    INSERT INTO [dbo].[Clinics] ([Id], [ClinicName]) VALUES
    (1, N'Al-Shifa Medical Center - Nasr City'),
    (2, N'Elite Specialized Clinics - New Cairo'),
    (3, N'Nile Healthcare Center - Maadi'),
    (4, N'Al-Amal Clinic - Mohandessin');
    SET IDENTITY_INSERT [dbo].[Clinics] OFF;
END
GO

-- Doctors
IF NOT EXISTS (SELECT 1 FROM [dbo].[Doctors])
BEGIN
    SET IDENTITY_INSERT [dbo].[Doctors] ON;
    INSERT INTO [dbo].[Doctors] ([Id], [FirstName], [LastName], [Username], [Email], [Password], [SpecialityId], [ClinicId], [Image]) VALUES
    (1, N'Ahmed', N'Khaled', N'ahmed.khaled', N'ahmed@clinic.eg', N'Doctor@123', 1, 1, N'https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop'),
    (2, N'Sara', N'Mahmoud', N'sara.mahmoud', N'sara@clinic.eg', N'Doctor@123', 4, 2, N'https://images.unsplash.com/photo-1594824813637-2708b79b291c?q=80&w=600&auto=format&fit=crop'),
    (3, N'Tarek', N'El-Menyawi', N'tarek.menyawi', N'tarek@clinic.eg', N'Doctor@123', 2, 3, N'https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop'),
    (4, N'Yasmine', N'El-Adawy', N'yasmine.adawy', N'yasmine@clinic.eg', N'Doctor@123', 5, 1, N'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop'),
    (5, N'Mohamed', N'Ibrahim', N'mohamed.ibrahim', N'mohamed@clinic.eg', N'Doctor@123', 3, 2, N'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop'),
    (6, N'Nour', N'El-Husseiny', N'nour.husseiny', N'nour@clinic.eg', N'Doctor@123', 6, 3, N'https://images.unsplash.com/photo-1651008376811-b90baee60c1f?q=80&w=600&auto=format&fit=crop'),
    (7, N'Karim', N'Farouk', N'karim.farouk', N'karim@clinic.eg', N'Doctor@123', 7, 4, N'https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=600&auto=format&fit=crop'),
    (8, N'Rania', N'El-Shafei', N'rania.shafei', N'rania@clinic.eg', N'Doctor@123', 8, 4, N'https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=600&auto=format&fit=crop');
    SET IDENTITY_INSERT [dbo].[Doctors] OFF;
END
GO

-- Patients
IF NOT EXISTS (SELECT 1 FROM [dbo].[Patients])
BEGIN
    SET IDENTITY_INSERT [dbo].[Patients] ON;
    INSERT INTO [dbo].[Patients] ([Id], [FirstName], [LastName], [Email], [DateOfBirth], [Gender]) VALUES
    (1, N'Omar', N'Hassan', N'omar.hassan@example.com', '1990-05-14', N'Male'),
    (2, N'Mariam', N'Abdullah', N'mariam.abdullah@example.com', '1995-10-22', N'Female'),
    (3, N'Youssef', N'Ali', N'youssef.ali@example.com', '1988-03-30', N'Male');
    SET IDENTITY_INSERT [dbo].[Patients] OFF;
END
GO

-- Appointments
IF NOT EXISTS (SELECT 1 FROM [dbo].[Appointments])
BEGIN
    SET IDENTITY_INSERT [dbo].[Appointments] ON;
    INSERT INTO [dbo].[Appointments] ([Id], [Title], [PatientId], [ClinicId], [CategoryId], [DoctorId], [StartTime], [DurationMinutes]) VALUES
    (1, N'Routine Internal Check Up', 1, 1, 1, 1, '2026-11-20T10:00:00', 30),
    (2, N'Dermatology Consultation', 2, 2, 4, 2, '2026-11-21T14:00:00', 45),
    (3, N'Comprehensive Cardiac Exam', 3, 3, 1, 3, '2026-11-22T11:30:00', 30),
    (4, N'Lab Results Follow-Up', 2, 1, 2, 1, '2026-11-23T12:00:00', 30),
    (5, N'Seasonal Allergy Check', 1, 2, 4, 2, '2026-11-24T15:30:00', 30);
    SET IDENTITY_INSERT [dbo].[Appointments] OFF;
END
GO

-- ContactMessages
IF NOT EXISTS (SELECT 1 FROM [dbo].[ContactMessages])
BEGIN
    SET IDENTITY_INSERT [dbo].[ContactMessages] ON;
    INSERT INTO [dbo].[ContactMessages] ([Id], [FirstName], [LastName], [Email], [Message], [DoctorId], [CreatedAt]) VALUES
    (1, N'Ali', N'Mohsen', N'ali.mohsen@gmail.com', N'Hello Dr. Ahmed, I would like to inquire about the required blood tests before my stomach consultation.', 1, '2026-11-12T14:30:00'),
    (2, N'Hoda', N'Soliman', N'hoda.soliman@gmail.com', N'Dear Dr. Sara, is laser treatment suitable for acne scars, and does it require any prior skincare preparation?', 2, '2026-11-13T09:15:00'),
    (3, N'Marwan', N'Osman', N'marwan.osman@gmail.com', N'Good morning Dr. Ahmed, could we possibly reschedule my follow-up appointment to 5:00 PM if available?', 1, '2026-11-13T11:45:00');
    SET IDENTITY_INSERT [dbo].[ContactMessages] OFF;
END
GO
