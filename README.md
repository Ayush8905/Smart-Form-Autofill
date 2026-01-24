# 🚀 SmartForm Autofill System

A powerful Chrome extension with Spring Boot backend that automatically fills web forms using saved profiles. Supports standard fields and unlimited custom fields!

## 🌐 Live Demo

**Backend API:** https://smart-form-autofill.onrender.com  
**Status:** ✅ Deployed and Running 24/7

## ✨ Features

- 🔐 **User Authentication** - Secure login/registration with JWT
- 📝 **Multiple Profiles** - Create unlimited autofill profiles
- 🎨 **Custom Fields** - Add any custom field (LinkedIn, GitHub, Student ID, etc.)
- 🤖 **Smart Autofill** - Intelligent field detection for Google Forms and any website
- ☁️ **Cloud Storage** - MongoDB Atlas for data persistence
- 🔒 **Secure** - Password hashing with BCrypt, JWT token authentication
- 🎯 **Easy to Use** - One-click autofill on any form
- 🌍 **Share with Friends** - Extension works globally with deployed backend

## 🏗️ Tech Stack

### Backend (Spring Boot)
- **Framework:** Spring Boot 3.5.9
- **Language:** Java 21
- **Database:** MongoDB Atlas (Cloud)
- **Security:** Spring Security + JWT (HS384)
- **Build Tool:** Maven 3.9
- **Deployment:** Render.com (Docker)
- **Port:** 8080

### Frontend (Chrome Extension)
- **Manifest:** V3 (Latest Chrome standard)
- **Content Scripts:** Intelligent form field detection
- **Popup UI:** Profile management interface
- **Background:** Service worker for message handling
- **Styling:** Custom CSS with modern design

## 📦 Project Structure

```
SmartForm-Autofill-System/
├── autofill-backend/          # Spring Boot Backend
│   ├── src/main/java/com/smartform/autofill/
│   │   ├── config/            # Security & CORS config
│   │   ├── controller/        # REST controllers
│   │   ├── dto/              # Data Transfer Objects
│   │   ├── model/            # MongoDB entities
│   │   ├── repository/       # Data repositories
│   │   ├── security/         # JWT & authentication
│   │   └── service/          # Business logic
│   └── pom.xml               # Maven dependencies
│
└── chrome-extension/          # Chrome Extension
    ├── manifest.json         # Extension config
    ├── popup.html           # Extension UI
    ├── popup.js             # UI logic
    ├── content.js           # Autofill logic
    ├── background.js        # Service worker
    └── popup.css           # Styling

```

## 🚀 Quick Start (Using Deployed Backend)

**Easiest way - No backend setup needed!**

### Install Chrome Extension

1. **Download Extension**
   - Clone or download this repository
   ```bash
   git clone https://github.com/Ayush8905/Smart-Form-Autofill.git
   ```

2. **Load Extension in Chrome**
   - Open Chrome and go to `chrome://extensions/`
   - Enable **"Developer mode"** (toggle in top-right corner)
   - Click **"Load unpacked"**
   - Select the `chrome-extension` folder from downloaded files
   - ✅ Extension icon appears in toolbar!

3. **Create Account & Use**
   - Click the extension icon in Chrome toolbar
   - Click **"Don't have an account? Register"**
   - Fill in:
     - Username (any unique name)
     - Email (your email)
     - Password (min 6 characters)
   - Click **Register**
   - Login with your credentials
   - Click **"+ Add New Profile"**
   - Fill your information (name, email, phone, address, etc.)
   - **Add Custom Fields** (optional):
     - Click **"+ Add Custom Field"**
     - Examples: `LinkedIn`, `GitHub`, `Portfolio`, `Student ID`
     - Enter values
   - Click **"Save Profile"**

4. **Autofill Any Form**
   - Visit any website with a form (Google Forms, signup pages, etc.)
   - Click the extension icon
   - Select your profile
   - Click **"Autofill Current Page"**
   - ✨ All fields filled automatically!

---

## 🛠️ Development Setup (Run Backend Locally)

**Only if you want to modify the backend**

### Prerequisites
- Java 21+
- Maven 3.9+
- MongoDB Atlas account (free tier)
- Chrome Browser

### Backend Setup

1. **Clone Repository**
   ```bash
   git clone https://github.com/Ayush8905/Smart-Form-Autofill.git
   cd Smart-Form-Autofill
   ```

2. **Configure MongoDB**
   - Create MongoDB Atlas account at https://mongodb.com/atlas
   - Create a free cluster
   - Get connection string
   - Create `.env` file or set environment variable:
   
   ```bash
   # Windows PowerShell
   $env:MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/"
   
   # Linux/Mac
   export MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/"
   ```

3. **Update Extension for Local Backend**
   - Open `chrome-extension/popup.js`
   - Change line 1:
   ```javascript
   const API_URL = 'http://localhost:8080';  // For local development
   ```

4. **Run Backend**
   ```bash
   cd autofill-backend
   
   # Linux/Mac
   ./mvnw spring-boot:run
   
   # Windows
   .\mvnw.cmd spring-boot:run
   ```
   
   Backend runs on: `http://localhost:8080`

5. **Reload Extension**
   - Go to `chrome://extensions/`
   - Click 🔄 reload button on SmartForm Autofill
   - Now it uses your local backend!

---

## 📤 Share Extension with Friends

### Option 1: Share as ZIP File
1. **Create ZIP:**
   - Right-click on `chrome-extension` folder
   - Select "Send to" → "Compressed (zipped) folder"
   - Name it `SmartForm-Autofill-Extension.zip`

2. **Send to Friends:**
   - Share via email, WhatsApp, Google Drive, etc.

3. **Friend Installs:**
   - Download and extract ZIP
   - Open Chrome → `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select extracted folder
   - ✅ Done! Works with same deployed backend

### Option 2: Share GitHub Link
Share this repository link:
```
https://github.com/Ayush8905/Smart-Form-Autofill
```
Friends can clone and load the `chrome-extension` folder.

---

## 🎯 API Endpoints

**Base URL:** `https://smart-form-autofill.onrender.com`

### Authentication
```http
POST /api/auth/register
Body: { "username": "string", "email": "string", "password": "string" }
Response: { "token": "jwt_token" }

POST /api/auth/login
Body: { "username": "string", "password": "string" }
Response: { "token": "jwt_token" }
```

### Profiles (Requires JWT Token)
```http
POST   /api/profiles
Headers: Authorization: Bearer {token}
Body: { "name": "...", "email": "...", "customFields": {...} }

GET    /api/profiles
Headers: Authorization: Bearer {token}
Response: [{ profile1 }, { profile2 }]

GET    /api/profiles/{id}
PUT    /api/profiles/{id}
DELETE /api/profiles/{id}
```

---

## 🔧 Configuration Files

### Backend (`application.properties`)
```properties
server.port=8080
spring.data.mongodb.uri=${MONGODB_URI}
spring.data.mongodb.database=autofill_db
```

### Extension (`popup.js`)
```javascript
// Production (deployed backend)
const API_URL = 'https://smart-form-autofill.onrender.com';

// Development (local backend)
// const API_URL = 'http://localhost:8080';
```

### Security (`SecurityConfig.java`)
- JWT token authentication with HS384 algorithm
- CORS enabled for Chrome extensions
- BCrypt password hashing
- Stateless session management

---

## 🐳 Docker Deployment

The backend includes a multi-stage Dockerfile for containerization:

```dockerfile
# Stage 1: Build with Maven
FROM maven:3.9-eclipse-temurin-21 AS build
WORKDIR /app
COPY pom.xml .
COPY src ./src
RUN mvn clean package -DskipTests

# Stage 2: Runtime with JRE
FROM eclipse-temurin:21-jre-alpine
WORKDIR /app
COPY --from=build /app/target/*.jar app.jar
EXPOSE 8080
ENTRYPOINT ["java", "-jar", "app.jar"]
```

---

## 🌐 Deployment Guide

### Current Deployment
✅ **Backend is already deployed and live at:**
```
https://smart-form-autofill.onrender.com
```

### Deploy Your Own Instance on Render.com (FREE)

1. **Fork this repository** on GitHub

2. **Create Render Account**
   - Go to https://render.com
   - Sign up with GitHub

3. **Create Web Service**
   - Click "New +" → "Web Service"
   - Connect your GitHub repository
   - Configure:
     - **Name:** `smart-form-autofill`
     - **Language:** Docker
     - **Branch:** main
     - **Root Directory:** `autofill-backend`
     - **Dockerfile Path:** `Dockerfile`
     - **Instance Type:** Free

4. **Add Environment Variable**
   - Add environment variable:
     - Key: `MONGODB_URI`
     - Value: Your MongoDB Atlas connection string

5. **Deploy**
   - Click "Deploy web service"
   - Wait 5-10 minutes for deployment
   - Get your URL: `https://your-app-name.onrender.com`

6. **Update Extension**
   - Open `chrome-extension/popup.js`
   - Update line 1 with your URL:
   ```javascript
   const API_URL = 'https://your-app-name.onrender.com';
   ```
   - Reload extension in Chrome

---

## 📸 Screenshots

(Screenshots showing extension UI, form autofill in action, profile management)

---

## 🔐 Security Features

- 🔑 **JWT Authentication** - Secure token-based auth
- 🔒 **Password Hashing** - BCrypt with salt
- 🛡️ **CORS Protection** - Configured for Chrome extensions
- 🚫 **CSRF Disabled** - Stateless REST API
- 📝 **Input Validation** - Server-side validation
- 🔐 **MongoDB Security** - Atlas network security

---

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📝 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

**Ayush Bhagwatkar**
- GitHub: [@Ayush8905](https://github.com/Ayush8905)

---

## 🙏 Acknowledgments

- Spring Boot Team
- MongoDB Atlas
- Chrome Extension Documentation
- Render.com for free hosting

---

## 📞 Support

If you have any questions or issues:
- Open an issue on GitHub
- Email: ayushbhagwatkar89@gmail.com

---

## ⭐ Star This Repository

If you find this project useful, please give it a star! ⭐

---

**Made with ❤️ by Ayush Bhagwatkar**
2. Go to https://render.com
3. Create "Web Service"
4. Connect GitHub repository
5. Build Command: `./mvnw clean package -DskipTests`
6. Start Command: `java -jar target/autofill-backend-0.0.1-SNAPSHOT.jar`
7. Add environment variable: `MONGODB_URI`
8. Deploy!

**Update extension:**
```javascript
const API_URL = 'https://your-app.onrender.com';
```

## 📝 Custom Fields Examples

Add any custom field you need:

- **Social Media:** LinkedIn, Twitter, GitHub, Instagram
- **Education:** Student ID, Roll Number, Department
- **Work:** Employee ID, Badge Number
- **Personal:** Portfolio URL, Blog, Discord

**How it works:** Extension matches field names with your custom field keys!

## 🛠️ Technologies Used

### Backend
- Spring Boot 3.5.9
- Spring Security
- Spring Data MongoDB
- JWT (io.jsonwebtoken 0.12.3)
- Lombok
- BCrypt password encoding

### Frontend
- Chrome Extension Manifest V3
- Vanilla JavaScript
- Chrome Storage API
- Chrome Tabs API

### Database
- MongoDB Atlas (Cloud)

## 🔒 Security Features

- ✅ Password hashing with BCrypt
- ✅ JWT token authentication
- ✅ Stateless sessions
- ✅ CORS protection
- ✅ Input validation
- ✅ MongoDB connection via environment variable

## 🤝 Contributing

Contributions welcome! Please:

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Author

**Ayush Bhagwatkar**
- GitHub: [@Ayush8905](https://github.com/Ayush8905)

## 🙏 Acknowledgments

- Spring Boot Documentation
- MongoDB Atlas
- Chrome Extension Documentation

## 📞 Support

For issues or questions:
- Open an issue on GitHub
- Email: ayushbhagwatkar@gmail.com

---

⭐ Star this repo if you find it helpful!

**Made with ❤️ by Ayush**
