// templates.js
const TEMPLATES = [
  { key: "modern", title: "Modern Two-Column", file: "modern.html", emoji: "🎨" },
  { key: "corporate", title: "Corporate Blue", file: "corporate.html", emoji: "💼" },
  { key: "google", title: "Google Style", file: "google.html", emoji: "🟦" },
  { key: "premium", title: "Premium Executive", file: "premium.html", emoji: "🏆" },
  { key: "student", title: "Student Clean", file: "student.html", emoji: "🎓" },
  { key: "creative", title: "Creative Header", file: "creative.html", emoji: "🌈" }
];

const grid = document.getElementById("templatesGrid");
TEMPLATES.forEach(t => {
  const el = document.createElement("div");
  el.className = "card";
  el.innerHTML = `<div style="display:flex;align-items:center;gap:12px"><div style="font-size:36px">${t.emoji}</div><div><strong>${t.title}</strong><div class="muted small">${t.key}</div></div></div>
    <div style="margin-top:10px;display:flex;gap:8px">
      <button class="btn small preview" data-key="${t.key}">Preview</button>
      <button class="btn small select" data-key="${t.key}">Select</button>
    </div>`;
  grid.appendChild(el);
});

grid.addEventListener("click", async (e) => {
  const target = e.target;
  if (target.classList.contains("preview")) {
    const key = target.dataset.key;
    await previewTemplateFile(key);
    location.href = "/builder";
  } else if (target.classList.contains("select")) {
    const key = target.dataset.key;
    localStorage.setItem("selectedTemplate", key);
    alert("Selected template: " + key + ". Open Builder to see it.");
    location.href = "/builder";
  }
});

// reuse preview loader functions from template file loader (if present)
async function previewTemplateFile(key){
  const map = {
    modern: "modern.html",
    corporate: "corporate.html",
    google: "google.html",
    premium: "premium.html",
    student: "student.html",
    creative: "creative.html"
  };
  const file = map[key];
  if(!file) return alert("No template found");
  const resp = await fetch("/templates/"+file);
  let html = await resp.text();
  // quick dummy sample content to show
  const sample = {
    name: "Jane Doe",
    headline: "Software Engineer",
    email: "jane@example.com",
    photo: "",
    summary: "Results-driven engineer with experience building scalable systems.",
    experience: "- Senior Engineer at ACME (2021-2024): Led ...\n- Engineer at Beta (2018-2021): Built ...",
    skills: "JavaScript, Node.js, React",
    extra: "Cert: AWS Solutions Architect"
  };
  html = html.replaceAll("{{name}}", window.common.escHtml(sample.name));
  html = html.replaceAll("{{headline}}", window.common.escHtml(sample.headline));
  html = html.replaceAll("{{email}}", window.common.escHtml(sample.email));
  html = html.replaceAll("{{photo}}", window.common.escHtml(sample.photo));
  html = html.replaceAll("{{summary}}", window.common.escHtml(sample.summary));
  html = html.replaceAll("{{experience}}", sample.experience);
  html = html.replaceAll("{{skills}}", window.common.escHtml(sample.skills));
  html = html.replaceAll("{{extra}}", window.common.escHtml(sample.extra));
  // store into localStorage so builder can load preview when opening
  localStorage.setItem("previewLoad", JSON.stringify({ content: html, title: sample.name+" — sample", template: key }));
}


