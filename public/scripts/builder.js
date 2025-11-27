// builder.js
// uses window.common functions
const token = localStorage.getItem("token");
const profile = JSON.parse(localStorage.getItem("profile") || "null");

const previewEl = document.getElementById("previewContent");
const resumeTitleEl = document.getElementById("resumeTitle");
const templateSelect = document.getElementById("templateSelect");
const accentPicker = document.getElementById("accentColorPicker");
const fontPicker = document.getElementById("fontPicker");

if (profile) {
  const nameDisplay = document.getElementById("userName");
  if (nameDisplay) nameDisplay.textContent = profile.name || profile.email;
}

// restore last selected template
const savedTpl = localStorage.getItem("selectedTemplate");
if (savedTpl) templateSelect.value = savedTpl;

// Accent color
accentPicker.addEventListener("change", (e) => {
  document.documentElement.style.setProperty("--accent", e.target.value);
  localStorage.setItem("accentColor", e.target.value);
});

// Font picker
fontPicker.addEventListener("change", (e) => {
  document.documentElement.style.setProperty("--font-sans", e.target.value);
  localStorage.setItem("resumeFont", e.target.value);
});

// Show preview using HTML templates
async function showInPreview(text) {
  const tpl = templateSelect.value || "modern";

  const map = {
    modern: "modern.html",
    corporate: "corporate.html",
    google: "google.html",
    premium: "premium.html",
    student: "student.html",
    creative: "creative.html"
  };

  try {
    const file = map[tpl];
    const resp = await fetch(`/templates/${file}`);
    let html = await resp.text();

    const data = {
      name: profile?.name || resumeTitleEl.value || "",
      headline: profile?.headline || "",
      email: profile?.email || "",
      photo: profile?.photo || "",
      summary: document.getElementById("summary").value || "",
      experience: document.getElementById("experience").value || "",
      skills: document.getElementById("skills").value || "",
      extra: document.getElementById("extra").value || "",
      education: profile?.education || ""
    };

    html = html.replaceAll("{{name}}", data.name);
    html = html.replaceAll("{{headline}}", data.headline);
    html = html.replaceAll("{{email}}", data.email);
    html = html.replaceAll("{{photo}}", data.photo);
    html = html.replaceAll("{{summary}}", data.summary);
    html = html.replaceAll("{{experience}}", data.experience);
    html = html.replaceAll("{{skills}}", data.skills);
    html = html.replaceAll("{{extra}}", data.extra);
    html = html.replaceAll("{{education}}", data.education);

    previewEl.innerHTML = html;
    return;
  } catch (err) {
    previewEl.innerText = text;
  }
}

// ----------------------
// AI Endpoints (FIXED)
// ----------------------

document.getElementById("generateBtn").addEventListener("click", async () => {
  previewEl.innerText = "Generating...";
  try {
    const res = await fetch("/api/ai/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
      body: JSON.stringify({
        summary: document.getElementById("summary").value,
        experience: document.getElementById("experience").value,
        skills: document.getElementById("skills").value,
        extra: document.getElementById("extra").value
      })
    });

    const j = await res.json();
    if (!res.ok) return alert(j.message);

    await showInPreview(j.output);
  } catch (err) {
    alert(err.message);
  }
});

document.getElementById("suggestSummaryBtn").addEventListener("click", async () => {
  const content = document.getElementById("summary").value;
  const res = await fetch("/api/ai/suggest", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({ type: "summary", content })
  });

  const j = await res.json();
  if (res.ok) document.getElementById("summary").value = j.suggestion;
  else alert(j.message);
});

document.getElementById("suggestExperienceBtn").addEventListener("click", async () => {
  const content = document.getElementById("experience").value;
  const res = await fetch("/api/ai/suggest", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({ type: "experience", content })
  });

  const j = await res.json();
  if (res.ok) document.getElementById("experience").value = j.suggestion;
  else alert(j.message);
});

document.getElementById("autoWriteBtn").addEventListener("click", async () => {
  const profileData = profile;
  const res = await fetch("/api/ai/auto-resume", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({
      profile: profileData,
      skills: document.getElementById("skills").value,
      experience: document.getElementById("experience").value
    })
  });

  const j = await res.json();
  if (res.ok) await showInPreview(j.resume);
  else alert(j.message);
});

document.getElementById("tailorBtn").addEventListener("click", async () => {
  const resumeText = previewEl.innerText;
  const jobDesc = document.getElementById("jobDescription").value;

  const res = await fetch("/api/ai/tailor-resume", {
    method: "POST",
    headers: { "Content-Type": "application/json", Authorization: "Bearer " + token },
    body: JSON.stringify({ resume: resumeText, jobDescription: jobDesc })
  });

  const j = await res.json();
  if (res.ok) await showInPreview(j.tailored);
  else alert(j.message);
});


