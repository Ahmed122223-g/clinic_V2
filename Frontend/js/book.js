// ============================================================
// جافاسكريبت صفحة حجز موعد جديد (Book Appointment)
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
  const doctorSelect = document.getElementById("doctorId");
  const categorySelect = document.getElementById("categoryId");
  const bookForm = document.getElementById("bookForm");
  const errorBox = document.getElementById("bookError");
  const summaryBox = document.getElementById("bookSummary");
  const submitBtn = document.getElementById("bookSubmitBtn");

  // ضبط التاريخ الافتراضي ليكون اليوم
  const startTimeInput = document.getElementById("startTime");
  const now = new Date();
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  startTimeInput.value = now.toISOString().slice(0, 16);

  // 1. جلب الأطباء والفئات من الباك إند
  async function loadFormData() {
    try {
      const docRes = await fetch(API.DOCTORS);
      if (docRes.ok) {
        const doctors = await docRes.json();
        doctors.forEach(function (doc) {
          const option = document.createElement("option");
          option.value = doc.id;
          option.textContent = "Dr. " + doc.fullName + " - " + doc.speciality;
          doctorSelect.appendChild(option);
        });
      }

      const catRes = await fetch(API.CATEGORIES);
      if (catRes.ok) {
        const categories = await catRes.json();
        categories.forEach(function (cat) {
          const option = document.createElement("option");
          option.value = cat.id;
          option.textContent = cat.categoryName;
          categorySelect.appendChild(option);
        });
      }
    } catch (err) {
      console.error("Failed to load doctors/categories:", err);
      errorBox.textContent = "Failed to connect to server. Make sure Backend is running.";
      errorBox.classList.remove("hidden");
    }
  }

  loadFormData();

  // 2. إرسال الحجز
  bookForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    errorBox.classList.add("hidden");
    summaryBox.classList.add("hidden");

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const dateOfBirth = document.getElementById("dateOfBirth").value;
    const email = document.getElementById("email").value.trim() || null;
    const doctorId = doctorSelect.value;
    const categoryId = categorySelect.value;
    const startTime = startTimeInput.value;
    const durationMinutes = document.getElementById("durationMinutes").value;

    if (!doctorId || !categoryId || !startTime || !durationMinutes) {
      errorBox.textContent = "Please fill all required fields.";
      errorBox.classList.remove("hidden");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Booking...";

    try {
      // أ) البحث عن المريض أو إنشاؤه لو غير موجود
      const patientsRes = await fetch(API.PATIENTS);
      if (!patientsRes.ok) throw new Error("Failed to fetch patients.");
      const patients = await patientsRes.json();

      const formDate = new Date(dateOfBirth);
      let patient = patients.find(function (p) {
        const dbDate = new Date(p.dateOfBirth);
        return (
          p.firstName.trim().toLowerCase() === firstName.toLowerCase() &&
          p.lastName.trim().toLowerCase() === lastName.toLowerCase() &&
          dbDate.getFullYear() === formDate.getFullYear() &&
          dbDate.getMonth() === formDate.getMonth() &&
          dbDate.getDate() === formDate.getDate()
        );
      });

      if (!patient) {
        const createPatientRes = await fetch(API.PATIENTS, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            firstName: firstName,
            lastName: lastName,
            dateOfBirth: dateOfBirth,
            email: email
          })
        });

        if (!createPatientRes.ok) {
          const errData = await createPatientRes.json().catch(function () { return null; });
          throw new Error((errData && errData.title) || "Failed to register patient.");
        }
        patient = await createPatientRes.json();
      }

      // ب) جلب بيانات الطبيب المختار لمعرفة رقم العيادة
      const doctorRes = await fetch(API.DOCTORS + "/" + doctorId);
      if (!doctorRes.ok) throw new Error("Failed to fetch selected doctor.");
      const doctor = await doctorRes.json();

      // ج) إنشاء الموعد
      const appRes = await fetch(API.APPOINTMENTS, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: "Appointment with Dr. " + doctor.fullName,
          patientId: patient.id,
          clinicId: doctor.clinicId,
          categoryId: Number(categoryId),
          doctorId: Number(doctorId),
          startTime: startTime,
          durationMinutes: Number(durationMinutes)
        })
      });

      if (!appRes.ok) {
        const errData = await appRes.json().catch(function () { return null; });
        throw new Error((errData && errData.title) || "Failed to create appointment.");
      }

      // د) عرض ملخص تأكيد الحجز
      summaryBox.innerHTML =
        "<strong>Appointment Confirmed!</strong><br>" +
        "Patient: " + patient.firstName + " " + patient.lastName + "<br>" +
        "Doctor: Dr. " + doctor.fullName + " (" + doctor.speciality + ")<br>" +
        "Date & Time: " + new Date(startTime).toLocaleString() + "<br>" +
        "Duration: " + durationMinutes + " minutes";
      summaryBox.classList.remove("hidden");

      bookForm.reset();
      startTimeInput.value = now.toISOString().slice(0, 16);
    } catch (err) {
      errorBox.textContent = err.message || "Failed to connect to the server.";
      errorBox.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Book now";
    }
  });
});
