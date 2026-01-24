# SmartForm Autofill Chrome Extension

## 🎉 Extension Created Successfully!

Your Chrome extension is ready to use with the backend API.

---

## 📁 Files Created

- **manifest.json** - Extension configuration
- **popup.html** - Extension popup UI
- **popup.css** - Styling for popup
- **popup.js** - Popup logic (login, register, manage profiles)
- **content.js** - Script that autofills forms on web pages
- **background.js** - Background service worker

---

## 🚀 How to Install

1. **Open Chrome** and go to: `chrome://extensions/`

2. **Enable Developer Mode** (toggle in top right)

3. **Click "Load unpacked"**

4. **Select folder:** `E:\Project2\SmartForm Autofill System\chrome-extension`

5. **Extension installed!** You'll see it in your extensions bar

---

## 📝 Note about Icons

The extension needs icons. For now, you'll see a default icon. To add custom icons:

1. Create 3 PNG images: 16x16, 48x48, 128x128 pixels
2. Name them: `icon16.png`, `icon48.png`, `icon128.png`
3. Save them in the `chrome-extension` folder

Or you can use the extension without icons - it will still work!

---

## 🎯 How to Use

### Step 1: Login/Register
1. Click the extension icon in Chrome toolbar
2. Register a new account or login
3. Your JWT token will be saved automatically

### Step 2: Add Profiles
1. Click "Add New Profile"
2. Fill in your autofill data (name, email, phone, address, etc.)
3. Save the profile
4. Add multiple profiles (Work, Personal, etc.)

### Step 3: Autofill Forms
1. Go to any website with a form (Google Forms, signup pages, etc.)
2. Click the extension icon
3. Select a profile from dropdown
4. Click "Autofill Current Page"
5. **Magic!** All form fields are filled automatically

---

## ✨ Features

✅ User authentication (register/login)
✅ Multiple profile management
✅ One-click autofill
✅ Smart field detection
✅ Works on all websites
✅ Visual feedback (fields turn green when filled)
✅ Secure JWT token storage

---

## 🔧 Field Detection

The extension intelligently detects and fills these fields:

- **Name:** First name, Last name, Full name
- **Contact:** Email, Phone number
- **Address:** Street, City, State, Zip code, Country
- **Personal:** Date of birth
- **Professional:** Company, Job title

---

## 🧪 Test It

**Try on these sites:**
- Google Forms
- Typeform
- Any signup/registration form
- Contact forms
- Survey forms

---

## 🔒 Security

- JWT tokens stored securely in Chrome storage
- Password fields are never autofilled
- Backend API on localhost:9090

---

## 🎨 Customization

Want to modify the extension?

- **UI Changes:** Edit `popup.html` and `popup.css`
- **Logic Changes:** Edit `popup.js`
- **Autofill Logic:** Edit `content.js`
- **Field Matching:** Modify `matchField()` function in `content.js`

---

## 🐛 Troubleshooting

**Extension not loading?**
- Make sure all files are in the `chrome-extension` folder
- Check Chrome Extensions page for errors
- Reload the extension after changes

**Autofill not working?**
- Make sure backend server is running (localhost:9090)
- Check that you're logged in
- Select a profile before clicking autofill

**Server connection failed?**
- Start your Spring Boot backend: `.\mvnw.cmd spring-boot:run`
- Verify server is running: http://localhost:9090

---

## 🎊 Your Extension is Complete!

The extension is fully functional and ready to autofill forms on any website!

**Next:** Load it in Chrome and start autofilling! 🚀
