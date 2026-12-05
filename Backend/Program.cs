using Microsoft.EntityFrameworkCore;
using Backend.Data;
using System.Reflection;
using Microsoft.OpenApi.Models;
using System.Text.Json.Serialization;

var builder = WebApplication.CreateBuilder(args);

// ============================================================
// 1. ربط قاعدة بيانات SQL Server
// ============================================================
var connectionString = builder.Configuration.GetConnectionString("DefaultConnection");

builder.Services.AddDbContext<DataContext>(options =>
{
    options.UseSqlServer(connectionString);
});

// ============================================================
// 2. إعداد الـ Controllers وتحويل الـ Enum لنص في JSON
// ============================================================
builder.Services.AddControllers()
    .AddJsonOptions(options =>
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

// ============================================================
// 3. إعداد Swagger لتوثيق وتجربة الـ API
// ============================================================
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new OpenApiInfo
    {
        Version = "v1",
        Title = "Clinic Appointment API",
        Description = "ASP.NET Core Web API for Clinic Appointments Booking"
    });

    var xmlFilename = $"{Assembly.GetExecutingAssembly().GetName().Name}.xml";
    var xmlPath = Path.Combine(AppContext.BaseDirectory, xmlFilename);
    if (File.Exists(xmlPath))
    {
        options.IncludeXmlComments(xmlPath);
    }
});

// ============================================================
// 4. إعداد CORS للسماح للفرونت إند بالاتصال بالباك إند
// ============================================================
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowAll", policy =>
    {
        policy.AllowAnyOrigin()
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

var app = builder.Build();

// ============================================================
// 5. إنشاء قاعدة البيانات والجداول والبيانات الأولية تلقائياً
// ============================================================
try
{
    using var scope = app.Services.CreateScope();
    var context = scope.ServiceProvider.GetRequiredService<DataContext>();
    context.Database.EnsureCreated();
}
catch (Exception ex)
{
    Console.WriteLine($"[Database Error]: {ex.Message}");
}

// تفعيل واجهة Swagger على الرابط /doc
app.UseSwagger();
app.UseSwaggerUI(d =>
{
    d.SwaggerEndpoint("/swagger/v1/swagger.json", "Clinic API V1");
    d.RoutePrefix = "doc";
});

app.UseCors("AllowAll");
app.UseAuthorization();

// نقطة فحص بسيطة للتأكد أن السيرفر يعمل
app.MapGet("/", () => Results.Ok(new
{
    status = "healthy",
    service = "Clinic Appointment API (SQL Server)",
    documentation = "/doc",
    timestamp = DateTime.UtcNow
}));

app.MapControllers();

app.Run();
