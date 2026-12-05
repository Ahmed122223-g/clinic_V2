// ============================================================
// جافاسكريبت نموذج التواصل مع الطبيب (Contact Form)
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
  const doctorSelect = document.getElementById("contactDoctorId");
  const contactForm = document.getElementById("contactForm");
  const errorBox = document.getElementById("contactError");
  const successBox = document.getElementById("contactSuccess");
  const submitBtn = document.getElementById("contactSubmitBtn");

  if (!contactForm) return;

  // 1. جلب قائمة الأطباء لملء القائمة المنسدلة
  async function loadDoctors() {
    try {
      const res = await fetch(API.DOCTORS);
      if (!res.ok) return;

      const doctors = await res.json();
      doctors.forEach(function (doc) {
        const option = document.createElement("option");
        option.value = doc.id;
        option.textContent = "Dr. " + doc.fullName + " - " + doc.speciality + " (" + doc.clinicName + ")";
        doctorSelect.appendChild(option);
      });
    } catch (err) {
      console.error("Failed to load doctors:", err);
    }
  }

  loadDoctors();

  // 2. إرسال الرسالة عند الضغط على زر الإرسال
  contactForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    errorBox.classList.add("hidden");
    successBox.classList.add("hidden");

    const firstName = document.getElementById("contactFirstName").value.trim();
    const lastName = document.getElementById("contactLastName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const doctorId = doctorSelect.value;
    const message = document.getElementById("contactMessage").value.trim();

    if (!doctorId) {
      errorBox.textContent = "Please select a doctor to contact.";
      errorBox.classList.remove("hidden");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending message...";

    try {
      const res = await fetch(API.CONTACT_MESSAGES, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName: firstName,
          lastName: lastName,
          email: email,
          doctorId: Number(doctorId),
          message: message
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(function () { return null; });
        throw new Error((errData && errData.message) || "Failed to send message. Please try again.");
      }

      const selectedText = doctorSelect.options[doctorSelect.selectedIndex].text;
      successBox.textContent = "Your message has been sent successfully to " + selectedText + "!";
      successBox.classList.remove("hidden");
      contactForm.reset();
    } catch (err) {
      errorBox.textContent = err.message || "Failed to connect to the server.";
      errorBox.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message to Doctor";
    }
  });
});
