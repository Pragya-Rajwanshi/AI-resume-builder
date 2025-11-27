
// common.js - utilities shared by frontend pages

// Theme toggle
const themeBtn = document.getElementById("toggleTheme");
if (themeBtn) {
  const saved = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", saved);
  themeBtn.textContent = saved === "dark" ? "Light" : "Dark";
  themeBtn.addEventListener("click", () => {
    const cur = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", cur);
    localStorage.setItem("theme", cur);
    themeBtn.textContent = cur === "dark" ? "Light" : "Dark";
  });
}

// Auth helpers
export async function apiPost(path, body = {}, token = null) {
  return fetch(path, { method: "POST", headers: Object.assign({ "Content-Type": "application/json" }, token ? { Authorization: "Bearer " + token } : {}), body: JSON.stringify(body) });
}

export async function apiGet(path, token = null) {
  return fetch(path, { headers: Object.assign({}, token ? { Authorization: "Bearer " + token } : {}) });
}

// Helper: safe html escape
export function escHtml(s) {
  if (!s) return "";
  return String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
}

// Small helper to read saved preview when user loaded a saved resume then went to builder
export function getSavedPreview() {
  const v = localStorage.getItem("previewLoad");
  if (!v) return null;
  try {
    const r = JSON.parse(v);
    localStorage.removeItem("previewLoad");
    return r;
  } catch { return null; }
}

// Expose to global for non-module pages
window.common = { apiPost, apiGet, escHtml, getSavedPreview };

// small logout helper used by pages
window.logout = function(){
  localStorage.removeItem("token");
  localStorage.removeItem("profile");
  location.href = "/auth";
};

// load current user into header
async function loadHeaderUser(){
  const token = localStorage.getItem("token");
  if(!token) return;
  try {
    const res = await apiGet("/api/profile", token);
    const j = await res.json();
    if(res.ok) {
      const name = j.user?.name || j.user?.email || "";
      const el = document.getElementById("userName");
      if(el) el.textContent = name;
    } else {
      // token invalid
      localStorage.removeItem("token");
      localStorage.removeItem("profile");
    }
  } catch(err){}
}
window.addEventListener("load", loadHeaderUser);
