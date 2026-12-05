// ============================================================
// جافاسكريبت لوحة تحكم الطبيب (Doctor Dashboard)
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
  // 1. التحقق من تسجيل الدخول
  const sessionStr = localStorage.getItem("clinic_doctor_session");
  if (!sessionStr) {
    window.location.href = "./login.html";
    return;
  }

  let doctor = null;
  try {
    doctor = JSON.parse(sessionStr);
  } catch (e) {
    localStorage.removeItem("clinic_doctor_session");
    window.location.href = "./login.html";
    return;
  }

  // 2. عرض بيانات الطبيب في أعلى الصفحة
  const docAvatar = document.getElementById("docAvatar");
  docAvatar.src = doctor.image || "../images/doctor-icon.svg";
  docAvatar.onerror = function () {
    docAvatar.src = "../images/doctor-icon.svg";
  };

  document.getElementById("docName").textContent = "Dr. " + doctor.fullName;
  document.getElementById("docSpeciality").textContent = doctor.speciality;
  document.getElementById("docClinicEmail").textContent =
    "🏥 " + doctor.clinicName + " | ✉️ " + doctor.email;

  // العناصر الخاصة بالتبويبات
  const tabAppointmentsBtn = document.getElementById("tabAppointmentsBtn");
  const tabMessagesBtn = document.getElementById("tabMessagesBtn");
  const appointmentsSection = document.getElementById("appointmentsSection");
  const messagesSection = document.getElementById("messagesSection");
  const appointmentsCount = document.getElementById("appointmentsCount");
  const messagesCount = document.getElementById("messagesCount");
  const lastUpdatedText = document.getElementById("lastUpdatedText");

  // 3. التبديل بين تبويب الكشوفات وتبويب الرسائل
  tabAppointmentsBtn.addEventListener("click", function () {
    tabAppointmentsBtn.classList.add("active");
    tabMessagesBtn.classList.remove("active");
    appointmentsSection.classList.remove("hidden");
    messagesSection.classList.add("hidden");
  });

  tabMessagesBtn.addEventListener("click", function () {
    tabMessagesBtn.classList.add("active");
    tabAppointmentsBtn.classList.remove("active");
    messagesSection.classList.remove("hidden");
    appointmentsSection.classList.add("hidden");
  });

  // 4. زر التحديث اليدوي وزر تسجيل الخروج
  document.getElementById("refreshBtn").addEventListener("click", function () {
    loadDoctorData();
  });

  document.getElementById("logoutBtn").addEventListener("click", function () {
    localStorage.removeItem("clinic_doctor_session");
    window.location.href = "./login.html";
  });

  // 5. دالة جلب الكشوفات والرسائل من السيرفر
  async function loadDoctorData() {
    try {
      // جلب الكشوفات
      const appRes = await fetch(API.APPOINTMENTS + "/doctor/" + doctor.id, { cache: "no-store" });
      if (appRes.ok) {
        const appointments = await appRes.json();
        renderAppointments(appointments || []);
      }

      // جلب الرسائل
      const msgRes = await fetch(API.CONTACT_MESSAGES + "/doctor/" + doctor.id, { cache: "no-store" });
      if (msgRes.ok) {
        const messages = await msgRes.json();
        renderMessages(messages || []);
      }

      lastUpdatedText.textContent = "Live auto-syncing (Updated " + new Date().toLocaleTimeString() + ")";
    } catch (err) {
      console.error("Error fetching doctor data:", err);
    }
  }

  // 6. رسم كروت الكشوفات
  function renderAppointments(list) {
    appointmentsCount.textContent = list.length;

    if (list.length === 0) {
      appointmentsSection.innerHTML =
        '<div class="card" style="text-align:center; padding:40px;">' +
        "<h3>No appointments scheduled</h3>" +
        '<p style="color:#6b7280; margin-top:6px;">New patient appointments booked online will automatically appear here.</p>' +
        "</div>";
      return;
    }

    let html = '<div class="grid-2">';
    list.forEach(function (app) {
      const emailHtml = app.patientEmail
        ? '<p><strong>Email:</strong> <a href="mailto:' + app.patientEmail + '" style="color:#2563eb;">' + app.patientEmail + "</a></p>"
        : "";

      html +=
        '<div class="card">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">' +
        '<span class="badge badge-green">' + app.categoryName + "</span>" +
        '<span class="badge badge-gray">⏱️ ' + app.durationMinutes + " mins</span>" +
        "</div>" +
        '<h3 style="margin-bottom:10px;">' + app.title + "</h3>" +
        '<p><strong>Patient:</strong> ' + app.patientName + "</p>" +
        emailHtml +
        '<p><strong>Clinic:</strong> ' + app.clinicName + "</p>" +
        '<p><strong>Date & Time:</strong> <span style="color:#2563eb; font-weight:bold;">' +
        new Date(app.startTime).toLocaleString() +
        "</span></p>" +
        "</div>";
    });
    html += "</div>";

    appointmentsSection.innerHTML = html;
  }

  // 7. رسم كروت الرسائل
  function renderMessages(list) {
    messagesCount.textContent = list.length;

    if (list.length === 0) {
      messagesSection.innerHTML =
        '<div class="card" style="text-align:center; padding:40px;">' +
        "<h3>No messages yet</h3>" +
        '<p style="color:#6b7280; margin-top:6px;">Messages sent by patients from the Contact Us page will appear here.</p>' +
        "</div>";
      return;
    }

    let html = '<div style="display:flex; flex-direction:column; gap:16px;">';
    list.forEach(function (msg) {
      const fullName = msg.patientFullName || msg.firstName + " " + msg.lastName;
      html +=
        '<div class="card">' +
        '<div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; border-bottom:1px solid #e5e7eb; padding-bottom:10px; margin-bottom:12px;">' +
        "<div>" +
        "<h4>" + fullName + "</h4>" +
        '<a href="mailto:' + msg.email + '" style="font-size:13px; color:#2563eb;">' + msg.email + "</a>" +
        "</div>" +
        '<span style="font-size:12px; color:#6b7280;">' + new Date(msg.createdAt).toLocaleString() + "</span>" +
        "</div>" +
        '<p style="background:#f9fafb; padding:12px; border-radius:8px; border:1px solid #f3f4f6;">' + msg.message + "</p>" +
        '<div style="text-align:right; margin-top:12px;">' +
        '<a href="mailto:' + msg.email + "?subject=Reply from Dr. " + encodeURIComponent(doctor.fullName) + '" class="btn btn-blue" style="padding:8px 14px; font-size:13px;">✉️ Reply via Email</a>' +
        "</div>" +
        "</div>";
    });
    html += "</div>";

    messagesSection.innerHTML = html;
  }

  // التحميل الأول ثم التحديث التلقائي كل 5 ثوانٍ
  loadDoctorData();
  setInterval(loadDoctorData, 5000);
});
