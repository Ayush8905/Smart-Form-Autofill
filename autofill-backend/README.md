# SmartForm Autofill System - Backend API

A Spring Boot REST API for managing user profiles and autofill data for a browser extension.

---

## 📋 Features

- **User Authentication:** Register and login with JWT tokens
- **Profile Management:** Create, read, update, and delete multiple profiles
- **Secure API:** JWT-based authentication with Spring Security
- **MongoDB Database:** Cloud-based MongoDB Atlas storage
- **CORS Support:** Ready for Chrome extension integration

---

## 🛠️ Tech Stack

- **Java 21** - Programming language
- **Spring Boot 3.5.9** - Backend framework
- **Spring Security** - Authentication & authorization
- **Spring Data MongoDB** - Database integration
- **MongoDB Atlas** - Cloud database
- **JWT (JSON Web Tokens)** - Stateless authentication
- **Lombok** - Code simplification
- **Maven** - Dependency management

---

## 📁 Project Structure

```
autofill-backend/
├── src/main/java/com/smartform/autofill/
│   ├── AutofillBackendApplication.java    # Main application
│   ├── config/
│   │   ├── SecurityConfig.java            # Security configuration
│   │   └── CorsConfig.java                # CORS configuration
│   ├── controller/
│   │   ├── AuthController.java            # Authentication endpoints
│   │   └── ProfileController.java         # Profile CRUD endpoints
│   ├── dto/
│   │   ├── LoginRequest.java              # Login data
│   │   ├── RegisterRequest.java           # Registration data
│   │   ├── AuthResponse.java              # Auth response with token
│   │   ├── ProfileRequest.java            # Profile input data
│   │   └── ProfileResponse.java           # Profile output data
│   ├── model/
│   │   ├── User.java                      # User entity
│   │   └── Profile.java                   # Profile entity
│   ├── repository/
│   │   ├── UserRepository.java            # User database operations
│   │   └── ProfileRepository.java         # Profile database operations
│   ├── security/
│   │   ├── JwtUtil.java                   # JWT token utilities
│   │   ├── JwtAuthenticationFilter.java   # JWT filter
│   │   └── CustomUserDetailsService.java  # User authentication
│   └── service/
│       ├── UserService.java               # User business logic
│       └── ProfileService.java            # Profile business logic
└── src/main/resources/
    └── application.properties             # Configuration
```

---

## 🚀 Setup Instructions

### Prerequisites
- Java 21 installed
- Maven installed
- MongoDB Atlas account (free tier)
- Postman (for API testing)

### Step 1: Clone Repository
```bash
git clone https://github.com/Ayush8905/Smart-Form-Autofill.git
cd Smart-Form-Autofill/autofill-backend
```

### Step 2: Configure MongoDB
1. Create a MongoDB Atlas cluster
2. Get your connection string
3. Set environment variable (PowerShell):
```powershell
$env:MONGODB_URI = "mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/autofill_db?retryWrites=true&w=majority"
```

### Step 3: Build Project
```bash
./mvnw clean compile
```

### Step 4: Run Server
```bash
./mvnw spring-boot:run
```

Server will start on **http://localhost:9090**

---

## 📡 API Endpoints

### Authentication (Public)

#### Register User
```http
POST /api/auth/register
Content-Type: application/json

{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "Password123"
}
```

#### Login User
```http
POST /api/auth/login
Content-Type: application/json

{
    "username": "john_doe",
    "password": "Password123"
}
```

**Response:** JWT token for authentication

---

### Profiles (Protected - Requires JWT Token)

#### Create Profile
```http
POST /api/profiles
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{
    "profileName": "Work Profile",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@company.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "dateOfBirth": "1990-01-15",
    "company": "Tech Corp",
    "jobTitle": "Software Engineer"
}
```

#### Get All Profiles
```http
GET /api/profiles
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Get Profile by ID
```http
GET /api/profiles/{profileId}
Authorization: Bearer YOUR_JWT_TOKEN
```

#### Update Profile
```http
PUT /api/profiles/{profileId}
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json

{...profile data...}
```

#### Delete Profile
```http
DELETE /api/profiles/{profileId}
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🔒 Security Features

1. **Password Encryption:** BCrypt hashing
2. **JWT Authentication:** Stateless token-based auth
3. **CORS Configuration:** Cross-origin support for browser extension
4. **Input Validation:** Jakarta validation annotations
5. **Access Control:** Users can only access their own profiles

---

## 🧪 Testing with Postman

See [POSTMAN_TESTING_GUIDE.md](POSTMAN_TESTING_GUIDE.md) for detailed testing instructions.

**Quick Test Flow:**
1. Register a new user → Get JWT token
2. Create a profile with token
3. Get all profiles
4. Update profile
5. Delete profile

---

## 🌐 Environment Variables

Required environment variable:
```
MONGODB_URI = your_mongodb_connection_string
```

**Security:** Never commit the MongoDB URI to version control!

---

## 📝 Database Collections

### Users Collection
```json
{
    "_id": "ObjectId",
    "username": "john_doe",
    "email": "john@example.com",
    "password": "$2a$10$encrypted_password",
    "createdAt": "2026-01-23T14:30:00Z",
    "updatedAt": "2026-01-23T14:30:00Z"
}
```

### Profiles Collection
```json
{
    "_id": "ObjectId",
    "userId": "user_object_id",
    "profileName": "Work Profile",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@company.com",
    "phone": "+1234567890",
    "address": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "dateOfBirth": "1990-01-15",
    "company": "Tech Corp",
    "jobTitle": "Software Engineer",
    "createdAt": "2026-01-23T14:30:00Z",
    "updatedAt": "2026-01-23T14:30:00Z"
}
```

---

## 🎯 Next Steps (Browser Extension)

1. Create Chrome extension with HTML/CSS/JavaScript
2. Use Fetch API to call backend endpoints
3. Store JWT token in Chrome storage
4. Inject autofill functionality into web pages
5. Fetch profiles and populate form fields

---

## 🐛 Troubleshooting

### Port Already in Use
Change port in `application.properties`:
```properties
server.port=9090
```

### MongoDB Connection Failed
- Check MONGODB_URI environment variable
- Verify MongoDB Atlas IP whitelist (allow 0.0.0.0/0 for testing)
- Confirm database user credentials

### JWT Token Invalid
- Token expires after time (configured in JwtUtil)
- Get new token by logging in again
- Check Authorization header format: `Bearer TOKEN`

---

## 📄 License

MIT License

---

## 👤 Author

**Ayush Bhagwatkar**  
GitHub: [@Ayush8905](https://github.com/Ayush8905)

---

## 🎉 Status

✅ **Backend Complete and Running!**
- Server: http://localhost:9090
- Authentication: Working
- Profile Management: Working
- MongoDB: Connected
- CORS: Configured

**Ready for browser extension development!**
