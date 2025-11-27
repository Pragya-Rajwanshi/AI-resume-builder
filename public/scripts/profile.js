// profile.js
const token = localStorage.getItem("token");
if(!token) location.href = "/auth";

const profileName = document.getElementById("profileName");
const profileEmail = document.getElementById("profileEmail");
const profileHeadline = document.getElementById("profileHeadline");
const profileBio = document.getElementById("profileBio");
const profileEducation = document.getElementById("profileEducation");
const profileImage = document.getElementById("profileImage");
const profilePhotoInput = document.getElementById("profilePhotoInput");
const suggestedRolesBox = document.getElementById("suggestedRolesBox");

async function loadProfile(){
  const res = await fetch("/api/profile", { headers: { Authorization: "Bearer " + token }});
  const j = await res.json();
  if(!res.ok) return alert("Failed to load profile");
  const u = j.user;
  profileName.value = u.name || "";
  profileEmail.value = u.email || "";
  profileHeadline.value = u.headline || "";
  profileBio.value = u.bio || "";
  profileEducation.value = u.education || "";
  profileImage.src = u.photo || "";
  localStorage.setItem("profile", JSON.stringify(u));
}
loadProfile();

profilePhotoInput.addEventListener("change", ()=> {
  const f = profilePhotoInput.files[0];
  if(!f) return;
  const reader = new FileReader();
  reader.onload = ()=> profileImage.src = reader.result;
  reader.readAsDataURL(f);
});

document.getElementById("saveProfileBtn").addEventListener("click", async () => {
  const body = {
    name: profileName.value,
    headline: profileHeadline.value,
    bio: profileBio.value,
    education: profileEducation.value,
    photo: profileImage.src
  };
  const res = await fetch("/api/profile", { method: "PUT", headers: { "Content-Type": "application/json", Authorization: "Bearer " + token }, body: JSON.stringify(body) });
  const j = await res.json();
  if(!res.ok) return alert(j.message || "Failed");
  localStorage.setItem("profile", JSON.stringify(j.user));
  alert("Profile saved");
});

document.getElementById("suggestBioBtn").addEventListener("click", async () => {
  const content = profileBio.value || "";
  if(!content) return alert("Write bio first");
  const res = await fetch("/api/suggest", { method:"POST", headers:{"Content-Type":"application/json", Authorization:"Bearer "+token}, body: JSON.stringify({ type:"bio", content })});
  const j = await res.json();
  if(!res.ok) return alert(j.message || "Failed");
  profileBio.value = j.suggestion || profileBio.value;
});

document.getElementById("suggestRolesBtn").addEventListener("click", async () => {
  const skills = document.getElementById("profileEducation")?.value || "";
  const exp = ""; const bio = profileBio.value || "";
  const res = await fetch("/api/suggest-job-roles", { method:"POST", headers:{"Content-Type":"application/json", Authorization:"Bearer "+token}, body: JSON.stringify({ skills, experience: exp, bio })});
  const j = await res.json();
  if(!res.ok) return alert(j.message || "Failed");
  suggestedRolesBox.textContent = j.roles || j.message || "No suggestions";
});

