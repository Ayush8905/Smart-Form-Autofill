# 🚀 SmartForm Autofill System

A powerful Chrome extension with Spring Boot backend that automatically fills web forms using saved profiles. Supports standard fields and unlimited custom fields!

## ✨ Features

- 🔐 **User Authentication** - Secure login/registration with JWT
- 📝 **Multiple Profiles** - Create unlimited autofill profiles
- 🎨 **Custom Fields** - Add any custom field (LinkedIn, GitHub, Student ID, etc.)
- 🤖 **Smart Autofill** - Intelligent field detection for Google Forms and any website
- ☁️ **Cloud Storage** - MongoDB Atlas for data persistence
- 🔒 **Secure** - Password hashing with BCrypt
- 🎯 **Easy to Use** - One-click autofill on any form

## 🏗️ Architecture

### Backend (Spring Boot)
- **Framework:** Spring Boot 3.5.9
- **Database:** MongoDB Atlas
- **Security:** Spring Security + JWT
- **API:** RESTful endpoints

### Frontend (Chrome Extension)
- **Manifest V3** - Latest Chrome extension standard
- **Content Scripts** - Inject autofill functionality
- **Popup UI** - Manage profiles and trigger autofill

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

## 🚀 Quick Start

### Prerequisites
- Java 21+
- Maven 3.6+
- Chrome Browser
- MongoDB Atlas account (free tier)

### Backend Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/Ayush8905/Smart-Form-Autofill.git
   cd Smart-Form-Autofill
   ```

2. **Configure MongoDB**
   - Create MongoDB Atlas account at https://mongodb.com/atlas
   - Create a cluster and get connection string
   - Set environment variable:
     ```bash
     # Windows PowerShell
     $env:MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/smartform"
     
     # Linux/Mac
     export MONGODB_URI="mongodb+srv://username:password@cluster.mongodb.net/smartform"
     ```

3. **Run Backend**
   ```bash
   cd autofill-backend
   ./mvnw spring-boot:run    # Linux/Mac
   .\mvnw.cmd spring-boot:run  # Windows
   ```
   
   Backend runs on: `http://localhost:9090`

### Chrome Extension Setup

1. **Open Chrome Extensions**
   - Navigate to `chrome://extensions/`
   - Enable "Developer mode" (top right)

2. **Load Extension**
   - Click "Load unpacked"
   - Select `chrome-extension` folder
   - Extension icon appears in toolbar!

3. **Register & Login**
   - Click extension icon
   - Register new account
   - Login with credentials

4. **Create Profile**
   - Click "+ Add New Profile"
   - Fill standard fields (name, email, phone, etc.)
   - **Add Custom Fields:**
     - Click "+ Add Custom Field"
     - Field Name: `LinkedIn`
     - Value: `https://linkedin.com/in/yourname`
   - Save profile

5. **Use Autofill**
   - Visit any form (Google Forms, signup pages, etc.)
   - Click extension icon
   - Select profile
   - Click "Autofill Current Page"
   - ✨ Magic happens!

## 🎯 API Endpoints

### Authentication
```
POST /api/auth/register - Register new user
POST /api/auth/login    - Login user
```

### Profiles
```
POST   /api/profiles           - Create profile
GET    /api/profiles           - Get all profiles
GET    /api/profiles/{id}      - Get profile by ID
PUT    /api/profiles/{id}      - Update profile
DELETE /api/profiles/{id}      - Delete profile
```

## 🔧 Configuration

### Backend (`application.properties`)
```properties
server.port=9090
spring.data.mongodb.uri=${MONGODB_URI}
spring.data.mongodb.auto-index-creation=true
```

### Extension (`popup.js`)
```javascript
const API_URL = 'http://localhost:9090';  // Change for production
```

## 🌐 Deployment

### Deploy Backend to Render.com (FREE)

1. Push code to GitHub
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
