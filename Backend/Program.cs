using Microsoft.EntityFrameworkCore;
using Backend.Data;
using System.Reflection;
using Microsoft.OpenApi.Models;
using System.Text.Json.Serialization;
using Npgsql;

// ============================================================
// 1. إعدادات توافق التواريخ في PostgreSQL
// Compatibility switch for Npgsql DateTime handling
// ============================================================
AppContext.SetSwitch("Npgsql.EnableLegacyTimestampBehavior", true);

var builder = WebApplication.CreateBuilder(args);

// ============================================================
// 2. تحديد المنفذ (Port) ديناميكياً لاستضافة السيرفر (Vercel / Cloud)
// ============================================================
var port = Environment.GetEnvironmentVariable("PORT") ?? "8080";
builder.WebHost.UseUrls($"http://0.0.0.0:{port}");

// ============================================================
// 3. قراءة رابط قاعدة البيانات (Neon PostgreSQL أو SQL Server محلي)
// ============================================================
var rawConnection = Environment.GetEnvironmentVariable("DATABASE_URL")
    ?? Environment.GetEnvironmentVariable("POSTGRES_URL")
    ?? builder.Configuration.GetConnectionString("DefaultConnection")
    ?? string.Empty;

// فحص نوع قاعدة البيانات: هل هي PostgreSQL أم SQL Server؟
if (IsPostgres(rawConnection))
{
    // تحويل رابط PostgreSQL لصيغة Npgsql المناسبة
    var pgConnection = FormatPostgresConnection(rawConnection);
    builder.Services.AddDbContext<DataContext>(options =>
    {
        options.UseNpgsql(pgConnection);
    });
}
else
{
    // استخدام SQL Server في حال التطوير المحلي
    builder.Services.AddDbContext<DataContext>(options =>
    {
        options.UseSqlServer(rawConnection);
    });
}

// ============================================================
// 4. إعداد الـ Controllers والـ JSON
// ============================================================
builder.Services.AddControllers()
    .AddJsonOptions(options =>
        options.JsonSerializerOptions.Converters.Add(new JsonStringEnumConverter()));

// ============================================================
// 5. توثيق الـ API عبر Swagger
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
// 6. إعداد CORS للسماح للفرونت إند بالتواصل مع الباك إند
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
// 7. إنشاء الجداول وتعبئة البيانات تلقائياً (Database Init)
// ============================================================
try
{
    using var scope = app.Services.CreateScope();
    var context = scope.ServiceProvider.GetRequiredService<DataContext>();
    context.Database.EnsureCreated();
}
catch (Exception ex)
{
    Console.WriteLine($"[Database Init Note]: {ex.Message}");
}

// تفعيل واجهة Swagger
app.UseSwagger();
app.UseSwaggerUI(d =>
{
    d.SwaggerEndpoint("/swagger/v1/swagger.json", "Clinic API V1");
    d.RoutePrefix = "doc";
});

app.UseCors("AllowAll");
app.UseAuthorization();

// ============================================================
// 8. فحص الحالة (Health Check) والصفحة الرئيسية
// ============================================================
app.MapGet("/", () => Results.Ok(new
{
    status = "healthy",
    service = "Clinic Appointment API",
    documentation = "/doc",
    timestamp = DateTime.UtcNow
}));

app.MapGet("/health", () => Results.Ok(new
{
    status = "healthy",
    time = DateTime.UtcNow
}));

app.MapControllers();

app.Run();

// ============================================================
// دوال مساعدة بسيطة ومباشرة (Helper Functions)
// ============================================================

// التحقق هل نص الاتصال تابع لـ PostgreSQL
static bool IsPostgres(string conn)
{
    if (string.IsNullOrWhiteSpace(conn)) return false;
    return conn.StartsWith("postgres://", StringComparison.OrdinalIgnoreCase)
        || conn.StartsWith("postgresql://", StringComparison.OrdinalIgnoreCase)
        || conn.Contains("Host=", StringComparison.OrdinalIgnoreCase)
        || conn.Contains(".neon.tech", StringComparison.OrdinalIgnoreCase);
}

// تحويل رابط postgresql:// إلى الصيغة القياسية Npgsql
static string FormatPostgresConnection(string url)
{
    if (string.IsNullOrWhiteSpace(url)) return url;
    if (!url.StartsWith("postgres://", StringComparison.OrdinalIgnoreCase) &&
        !url.StartsWith("postgresql://", StringComparison.OrdinalIgnoreCase))
    {
        return url;
    }

    try
    {
        var uri = new Uri(url);
        var userInfo = uri.UserInfo.Split(':', 2);
        var username = Uri.UnescapeDataString(userInfo[0]);
        var password = userInfo.Length > 1 ? Uri.UnescapeDataString(userInfo[1]) : string.Empty;
        var host = uri.Host;
        var port = uri.Port > 0 ? uri.Port : 5432;
        var database = uri.AbsolutePath.TrimStart('/');
        if (string.IsNullOrEmpty(database)) database = "neondb";

        var builder = new NpgsqlConnectionStringBuilder
        {
            Host = host,
            Port = port,
            Database = database,
            Username = username,
            Password = password,
            SslMode = SslMode.Require,
            Pooling = true
        };

        return builder.ConnectionString;
    }
    catch
    {
        return url;
    }
}
