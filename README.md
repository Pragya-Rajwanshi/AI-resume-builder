# AI Resume Builder — Multi-Page Website

A complete multi-page AI Resume Builder built using **Node.js, Express, MongoDB, HTML, CSS, JavaScript**, and **HuggingFace free AI models**.

This website allows users to create, edit, save, and download professional resumes using modern templates and AI features.

---

## 🚀 Features

- ✔ Multi-page website structure  
- ✔ Login / Register (JWT Auth)  
- ✔ Resume Builder with live preview  
- ✔ AI resume generation (HuggingFace – FREE)  
- ✔ Improve bullets & summary with AI  
- ✔ Tailor resume to job description  
- ✔ Suggest best-fit job roles  
- ✔ Profile page (name, headline, photo, education)  
- ✔ Saved resumes page  
- ✔ Multiple real templates (Modern, Corporate, Google, Premium, Student, Creative)  
- ✔ Color theme picker  
- ✔ Font selector  
- ✔ Dark mode  
- ✔ PDF export  

---

## 📁 Project File Structure

Paste this entire section as it is:

ai-resume-builder/
│
├── server.js
├── package.json
├── .env
├── .env.example
├── README.md
│
├── models/
│ ├── User.js
│ └── Resume.js
│
└── public/
├── index.html
├── auth.html
├── builder.html
├── templates.html
├── profile.html
├── saved.html
│
├── styles/
│ ├── styles.css
│ └── templates/
│ └── template.css
│
├── scripts/
│ ├── common.js
│ ├── auth.js
│ ├── builder.js
│ ├── templates.js
│ └── profile.js
│
└── templates/
├── modern.html
├── corporate.html
├── google.html
├── premium.html
├── student.html
└── creative.html


---

## 🛠 How to Install & Run

### 1️⃣ Install dependencies

```bash
npm install

2️⃣ Create your .env file

Create a new file called .env:

PORT=3000
MONGO_URI=mongodb+srv://<USERNAME>:<PASSWORD>@cluster0.xxxxx.mongodb.net/airesume?retryWrites=true&w=majority
JWT_SECRET=your_secret_key
HF_MODEL_URL=https://api-inference.huggingface.co/models/google/flan-t5-large


✔ Replace <USERNAME> and <PASSWORD> with your MongoDB Atlas credentials.

3️⃣ Start the server
npm start

4️⃣ Open website

Open the browser:

👉 http://localhost:3000

🌐 Website Pages
Page	URL
Landing Page	/
Login/Register	/auth
Resume Builder	/builder
Templates Gallery	/templates
Profile Page	/profile
Saved Resumes	/saved
🤖 AI Features

Uses free HuggingFace inference:

Model:

google/flan-t5-large


Used for:

Generate full resume
Improve text
Tailor resume to JD
Suggest job roles

📄 Templates Included

Stored in /public/templates/:

modern.html

corporate.html

google.html

premium.html

student.html

creative.html

Each template supports:

Name

Headline

Profile photo

Summary

Experience

Skills

Education

Certifications

💾 Saving Resumes

Resumes are stored in MongoDB with:

Title

Template

HTML content

Raw data fields

Updated timestamp

Users can view them at /saved.

📤 Export to PDF

Uses html2pdf.js for high-quality A4 PDF export.

🎉 Project Ready!

Your full AI Resume Builder website is ready to use.
If you want deployment instructions for:

Render

Vercel

Netlify

GitHub Pages (frontend only)

Just tell me!


---

# 👍 Your README.md is now ready.
