// auth.js

// REGISTER
document.getElementById("registerBtn").addEventListener("click", async () => {
  const name = document.getElementById("regName").value.trim();
  const email = document.getElementById("regEmail").value.trim();
  const password = document.getElementById("regPassword").value.trim();

  if (!name || !email || !password) return alert("Fill all fields");

  try {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password })
    });

    const j = await res.json();

    if (res.ok) {
      localStorage.setItem("token", j.token);
      localStorage.setItem("profile", JSON.stringify(j.user));
      location.href = "/builder";
    } else {
      alert(j.message || JSON.stringify(j));
    }
  } catch (err) {
    alert(err.message);
  }
});


// LOGIN
document.getElementById("loginBtn").addEventListener("click", async () => {
  const email = document.getElementById("loginEmail").value.trim();
  const password = document.getElementById("loginPassword").value.trim();

  if (!email || !password) return alert("Fill all fields");

  try {
    const res = await fetch("/api/auth", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const j = await res.json();

    if (res.ok) {
      localStorage.setItem("token", j.token);
      localStorage.setItem("profile", JSON.stringify(j.user));
      location.href = "/builder";
    } else {
      alert(j.message || JSON.stringify(j));
    }
  } catch (err) {
    alert(err.message);
  }
});


