// ============================================================
// جافاسكريبت صفحة تسجيل دخول الطبيب (Doctor Login)
// ============================================================

document.addEventListener("DOMContentLoaded", function () {
  const loginForm = document.getElementById("loginForm");
  const errorBox = document.getElementById("loginError");
  const submitBtn = document.getElementById("loginBtn");

  loginForm.addEventListener("submit", async function (e) {
    e.preventDefault();
    errorBox.classList.add("hidden");

    const usernameOrEmail = document.getElementById("usernameOrEmail").value.trim();
    const password = document.getElementById("password").value;

    submitBtn.disabled = true;
    submitBtn.textContent = "Signing in...";

    try {
      const res = await fetch(API.AUTH + "/doctor-login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          usernameOrEmail: usernameOrEmail,
          password: password
        })
      });

      const data = await res.json().catch(function () { return null; });

      if (!res.ok) {
        throw new Error((data && data.message) || "Invalid username or password.");
      }

      // حفظ جلسة الطبيب في localStorage والانتقال للداشبورد
      localStorage.setItem("clinic_doctor_session", JSON.stringify(data));
      window.location.href = "./dashboard.html";
    } catch (err) {
      errorBox.textContent = err.message || "Failed to connect to the server.";
      errorBox.classList.remove("hidden");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Sign In";
    }
  });
});
