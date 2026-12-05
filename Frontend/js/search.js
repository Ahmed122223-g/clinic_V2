// ============================================================
// جافاسكريبت صفحة البحث عن الأطباء (Search Doctors)
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
  const searchForm = document.getElementById("searchForm");
  const searchInput = document.getElementById("searchInput");
  const errorBox = document.getElementById("searchError");
  const resultsList = document.getElementById("searchResults");

  searchForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    errorBox.classList.add("hidden");
    resultsList.innerHTML = "";

    const term = searchInput.value.trim();
    if (!term) return;

    try {
      const res = await fetch(API.DOCTORS + "/search/" + encodeURIComponent(term));

      if (!res.ok) {
        errorBox.textContent = "No doctors found matching your search.";
        errorBox.classList.remove("hidden");
        return;
      }

      const doctors = await res.json();
      if (!doctors || doctors.length === 0) {
        errorBox.textContent = "No doctors found matching your search.";
        errorBox.classList.remove("hidden");
        return;
      }

      // عرض كل طبيب في كارت
      doctors.forEach(function (doctor) {
        const card = document.createElement("div");
        card.className = "doctor-card";

        const imgSrc = doctor.image || "./images/doctor-icon.svg";

        card.innerHTML =
          '<img src="' + imgSrc + '" alt="Doctor" class="avatar" onerror="this.src=\'./images/doctor-icon.svg\'">' +
          "<div>" +
          "<h3>Dr. " + doctor.fullName + "</h3>" +
          "<p><strong>Speciality:</strong> " + doctor.speciality + "</p>" +
          "<p><strong>Clinic:</strong> " + doctor.clinicName + "</p>" +
          '<div style="margin-top: 10px;">' +
          '<a href="./book.html" class="btn btn-orange" style="padding: 8px 14px; font-size: 13px;">Book Appointment</a>' +
          "</div>" +
          "</div>";

        resultsList.appendChild(card);
      });

      searchInput.value = "";
    } catch (err) {
      console.error("Search error:", err);
      errorBox.textContent = "Failed to connect to the server.";
      errorBox.classList.remove("hidden");
    }
  });
});
