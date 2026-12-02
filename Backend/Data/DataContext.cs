using Microsoft.EntityFrameworkCore;
using Backend.Models;

namespace Backend.Data
{
    public class DataContext : DbContext
    {
        public DataContext(DbContextOptions options) : base(options)
        {

        }
        public DbSet<Patient> Patients { get; set; }
        public DbSet<Appointment> Appointments { get; set; }
        public DbSet<Category> Categories { get; set; }
        public DbSet<Clinic> Clinics { get; set; }
        public DbSet<Doctor> Doctors { get; set; }
        public DbSet<Speciality> Specialities { get; set; }
        public DbSet<ContactMessage> ContactMessages { get; set; }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<Patient>()
            .Property(p => p.Gender)
            .HasConversion<string>();

            modelBuilder.Entity<Patient>()
            .HasIndex(p => p.Email)
            .IsUnique();

            modelBuilder.Entity<Patient>()
                .HasMany(p => p.Appointments)
                .WithOne(a => a.Patient)
                .HasForeignKey(a => a.PatientId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<Doctor>()
                .HasOne(d => d.Speciality)
                .WithMany(s => s.Doctors)
                .HasForeignKey(d => d.SpecialityId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<Clinic>()
                .HasMany(c => c.Doctors)
                .WithOne(d => d.Clinic)
                .HasForeignKey(d => d.ClinicId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<Clinic>()
                .HasMany(c => c.Appointments)
                .WithOne(a => a.Clinic)
                .HasForeignKey(a => a.ClinicId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<Category>()
                .HasMany(c => c.Appointments)
                .WithOne(a => a.Category)
                .HasForeignKey(a => a.CategoryId)
                .OnDelete(DeleteBehavior.NoAction);

            modelBuilder.Entity<Doctor>()
                .HasMany(d => d.ContactMessages)
                .WithOne(m => m.Doctor)
                .HasForeignKey(m => m.DoctorId)
                .OnDelete(DeleteBehavior.Cascade);

            base.OnModelCreating(modelBuilder);
            modelBuilder.Entity<Category>()
            .HasData(
                new Category { Id = 1, CategoryName = "General Check Up" },
                new Category { Id = 2, CategoryName = "Follow Up Consultation" },
                new Category { Id = 3, CategoryName = "Urgent Care" },
                new Category { Id = 4, CategoryName = "Specialized Consultation" }
            );

            modelBuilder.Entity<Speciality>()
            .HasData(
                new Speciality { Id = 1, Title = "Internal Medicine & Gastroenterology" },
                new Speciality { Id = 2, Title = "Cardiology" },
                new Speciality { Id = 3, Title = "Orthopedic Surgery" },
                new Speciality { Id = 4, Title = "Dermatology & Cosmetology" },
                new Speciality { Id = 5, Title = "Ophthalmology" },
                new Speciality { Id = 6, Title = "Pediatrics" },
                new Speciality { Id = 7, Title = "Dentistry" },
                new Speciality { Id = 8, Title = "Neurology" }
            );

            modelBuilder.Entity<Clinic>()
            .HasData(
                new Clinic { Id = 1, ClinicName = "Al-Shifa Medical Center - Nasr City" },
                new Clinic { Id = 2, ClinicName = "Elite Specialized Clinics - New Cairo" },
                new Clinic { Id = 3, ClinicName = "Nile Healthcare Center - Maadi" },
                new Clinic { Id = 4, ClinicName = "Al-Amal Clinic - Mohandessin" }
            );

            modelBuilder.Entity<Doctor>()
            .HasData(
                new Doctor { Id = 1, FirstName = "Ahmed", LastName = "Khaled", Username = "ahmed.khaled", Email = "ahmed@clinic.eg", Password = "Doctor@123", SpecialityId = 1, ClinicId = 1, Image = "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop" },
                new Doctor { Id = 2, FirstName = "Sara", LastName = "Mahmoud", Username = "sara.mahmoud", Email = "sara@clinic.eg", Password = "Doctor@123", SpecialityId = 4, ClinicId = 2, Image = "https://images.unsplash.com/photo-1594824813637-2708b79b291c?q=80&w=600&auto=format&fit=crop" },
                new Doctor { Id = 3, FirstName = "Tarek", LastName = "El-Menyawi", Username = "tarek.menyawi", Email = "tarek@clinic.eg", Password = "Doctor@123", SpecialityId = 2, ClinicId = 3, Image = "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=600&auto=format&fit=crop" },
                new Doctor { Id = 4, FirstName = "Yasmine", LastName = "El-Adawy", Username = "yasmine.adawy", Email = "yasmine@clinic.eg", Password = "Doctor@123", SpecialityId = 5, ClinicId = 1, Image = "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop" },
                new Doctor { Id = 5, FirstName = "Mohamed", LastName = "Ibrahim", Username = "mohamed.ibrahim", Email = "mohamed@clinic.eg", Password = "Doctor@123", SpecialityId = 3, ClinicId = 2, Image = "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop" },
                new Doctor { Id = 6, FirstName = "Nour", LastName = "El-Husseiny", Username = "nour.husseiny", Email = "nour@clinic.eg", Password = "Doctor@123", SpecialityId = 6, ClinicId = 3, Image = "https://images.unsplash.com/photo-1651008376811-b90baee60c1f?q=80&w=600&auto=format&fit=crop" },
                new Doctor { Id = 7, FirstName = "Karim", LastName = "Farouk", Username = "karim.farouk", Email = "karim@clinic.eg", Password = "Doctor@123", SpecialityId = 7, ClinicId = 4, Image = "https://images.unsplash.com/photo-1582750433449-648ed127bb54?q=80&w=600&auto=format&fit=crop" },
                new Doctor { Id = 8, FirstName = "Rania", LastName = "El-Shafei", Username = "rania.shafei", Email = "rania@clinic.eg", Password = "Doctor@123", SpecialityId = 8, ClinicId = 4, Image = "https://images.unsplash.com/photo-1527613426441-4da17471b66d?q=80&w=600&auto=format&fit=crop" }
            );

            modelBuilder.Entity<Patient>()
            .HasData(
                new Patient { Id = 1, FirstName = "Omar", LastName = "Hassan", Email = "omar.hassan@example.com", DateOfBirth = new DateTime(1990, 5, 14), Gender = "Male" },
                new Patient { Id = 2, FirstName = "Mariam", LastName = "Abdullah", Email = "mariam.abdullah@example.com", DateOfBirth = new DateTime(1995, 10, 22), Gender = "Female" },
                new Patient { Id = 3, FirstName = "Youssef", LastName = "Ali", Email = "youssef.ali@example.com", DateOfBirth = new DateTime(1988, 3, 30), Gender = "Male" }
            );

            modelBuilder.Entity<Appointment>()
            .HasData(
                new Appointment { Id = 1, Title = "Routine Internal Check Up", PatientId = 1, ClinicId = 1, CategoryId = 1, DoctorId = 1, StartTime = new DateTime(2026, 11, 20, 10, 0, 0, DateTimeKind.Utc), DurationMinutes = 30 },
                new Appointment { Id = 2, Title = "Dermatology Consultation", PatientId = 2, ClinicId = 2, CategoryId = 4, DoctorId = 2, StartTime = new DateTime(2026, 11, 21, 14, 0, 0, DateTimeKind.Utc), DurationMinutes = 45 },
                new Appointment { Id = 3, Title = "Comprehensive Cardiac Exam", PatientId = 3, ClinicId = 3, CategoryId = 1, DoctorId = 3, StartTime = new DateTime(2026, 11, 22, 11, 30, 0, DateTimeKind.Utc), DurationMinutes = 30 },
                new Appointment { Id = 4, Title = "Lab Results Follow-Up", PatientId = 2, ClinicId = 1, CategoryId = 2, DoctorId = 1, StartTime = new DateTime(2026, 11, 23, 12, 0, 0, DateTimeKind.Utc), DurationMinutes = 30 },
                new Appointment { Id = 5, Title = "Seasonal Allergy Check", PatientId = 1, ClinicId = 2, CategoryId = 4, DoctorId = 2, StartTime = new DateTime(2026, 11, 24, 15, 30, 0, DateTimeKind.Utc), DurationMinutes = 30 }
            );

            modelBuilder.Entity<ContactMessage>()
            .HasData(
                new ContactMessage
                {
                    Id = 1,
                    FirstName = "Ali",
                    LastName = "Mohsen",
                    Email = "ali.mohsen@gmail.com",
                    DoctorId = 1,
                    Message = "Hello Dr. Ahmed, I would like to inquire about the required blood tests before my stomach consultation.",
                    CreatedAt = new DateTime(2026, 11, 12, 14, 30, 0, DateTimeKind.Utc)
                },
                new ContactMessage
                {
                    Id = 2,
                    FirstName = "Hoda",
                    LastName = "Soliman",
                    Email = "hoda.soliman@gmail.com",
                    DoctorId = 2,
                    Message = "Dear Dr. Sara, is laser treatment suitable for acne scars, and does it require any prior skincare preparation?",
                    CreatedAt = new DateTime(2026, 11, 13, 9, 15, 0, DateTimeKind.Utc)
                },
                new ContactMessage
                {
                    Id = 3,
                    FirstName = "Marwan",
                    LastName = "Osman",
                    Email = "marwan.osman@gmail.com",
                    DoctorId = 1,
                    Message = "Good morning Dr. Ahmed, could we possibly reschedule my follow-up appointment to 5:00 PM if available?",
                    CreatedAt = new DateTime(2026, 11, 13, 11, 45, 0, DateTimeKind.Utc)
                }
            );
        }
    }
}
