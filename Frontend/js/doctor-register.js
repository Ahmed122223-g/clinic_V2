// ============================================================
// جافاسكريبت صفحة إنشاء حساب طبيب جديد (Doctor Register)
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
  const registerForm = document.getElementById("registerForm");
  const specialitySelect = document.getElementById("specialityId");
  const clinicSelect = document.getElementById("clinicId");
  const errorBox = document.getElementById("registerError");
  const successBox = document.getElementById("registerSuccess");
  const submitBtn = document.getElementById("registerBtn");

  // 1. جلب التخصصات والعيادات لملء القوائم
  async function loadOptions() {
    try {
      const specRes = await fetch(API.SPECIALITIES);
      if (specRes.ok) {
        const specialities = await specRes.json();
        specialities.forEach(function (s) {
          const opt = document.createElement("option");
          opt.value = s.id;
          opt.textContent = s.title;
          specialitySelect.appendChild(opt);
        });
      }

      const clinicRes = await fetch(API.CLINICS);
      if (clinicRes.ok) {
        const clinics = await clinicRes.json();
        clinics.forEach(function (c) {
          const opt = document.createElement("option");
          opt.value = c.id;
          opt.textContent = c.clinicName;
          clinicSelect.appendChild(opt);
        });
      }
    } catch (err) {
      console.error("Failed to load options:", err);
    }
  }

  loadOptions();

  // 2. إرسال بيانات إنشاء الحساب
  registerForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    errorBox.classList.add("hidden");
    successBox.classList.add("hidden");

    const firstName = document.getElementById("firstName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const username = document.getElementById("username").value.trim();
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;
    const specialityId = specialitySelect.value;
    const clinicId = clinicSelect.value;
    const image = document.getElementById("image").value.trim();

    if (!specialityId || !clinicId) {
      errorBox.textContent = "Please select both a speciality and a clinic.";
      errorBox.classList.remove("hidden");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Creating Account...";

    try {
      const res = await fetch(API.AUTH + "/doctor-register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName,
          lastName: lastName,
          username: username,
          email: email,
          password: password,
          specialityId: Number(specialityId),
          clinicId: Number(clinicId),
          image: image || undefined
        })
      });

      const data = await res.json().catch(function () { return null; });

      if (!res.ok) {
        throw new Error((data && data.message) || "Registration failed. Please try again.");
      }

      successBox.textContent = "Account created successfully! Redirecting to dashboard...";
      successBox.classList.remove("hidden");
      localStorage.setItem("clinic_doctor_session", JSON.stringify(data));

      setTimeout(function () {
        window.location.href = "./dashboard.html";
      }, 1500);
    } catch (err) {
      errorBox.textContent = err.message || "Failed to connect to the server.";
      errorBox.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Complete Registration";
    }
  });
});
