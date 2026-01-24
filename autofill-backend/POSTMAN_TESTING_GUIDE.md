# Postman API Testing Guide

## Server Running on: http://localhost:9090

---

## 1. Register User
**Method:** POST  
**URL:** `http://localhost:9090/api/auth/register`  
**Headers:** 
- Content-Type: application/json

**Body (JSON):**
```json
{
    "username": "john_doe",
    "email": "john@example.com",
    "password": "Password123"
}
```

**Expected Response (201 Created):**
```json
{
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "username": "john_doe",
    "email": "john@example.com"
}
```

**Copy the `token` from response for next requests!**

---

## 2. Login User
**Method:** POST  
**URL:** `http://localhost:9090/api/auth/login`  
**Headers:** 
- Content-Type: application/json

**Body (JSON):**
```json
{
    "username": "john_doe",
    "password": "Password123"
}
```

**Expected Response (200 OK):**
```json
{
    "token": "eyJhbGciOiJIUzI1NiJ9...",
    "username": "john_doe",
    "email": "john@example.com"
}
```

---

## 3. Create Profile (Requires Authentication)
**Method:** POST  
**URL:** `http://localhost:9090/api/profiles`  
**Headers:** 
- Content-Type: application/json
- Authorization: Bearer YOUR_TOKEN_HERE

**Body (JSON):**
```json
{
    "profileName": "Work Profile",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com",
    "phone": "+1234567890",
    "address": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "dateOfBirth": "1990-01-15",
    "company": "Tech Corp",
    "jobTitle": "Software Engineer"
}
```

**Expected Response (201 Created):**
```json
{
    "id": "65abc123def...",
    "profileName": "Work Profile",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@company.com",
    "phone": "+1234567890",
    "address": "123 Main Street",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "dateOfBirth": "1990-01-15",
    "company": "Tech Corp",
    "jobTitle": "Software Engineer",
    "createdAt": "2026-01-23T19:14:00.000+00:00",
    "updatedAt": "2026-01-23T19:14:00.000+00:00"
}
```

---

## 4. Get All Profiles (Requires Authentication)
**Method:** GET  
**URL:** `http://localhost:9090/api/profiles`  
**Headers:** 
- Authorization: Bearer YOUR_TOKEN_HERE

**Expected Response (200 OK):**
```json
[
    {
        "id": "65abc123def...",
        "profileName": "Work Profile",
        "firstName": "John",
        ...
    }
]
```

---

## 5. Get Profile by ID (Requires Authentication)
**Method:** GET  
**URL:** `http://localhost:9090/api/profiles/{profileId}`  
**Headers:** 
- Authorization: Bearer YOUR_TOKEN_HERE

**Example:** `http://localhost:9090/api/profiles/65abc123def`

**Expected Response (200 OK):**
```json
{
    "id": "65abc123def...",
    "profileName": "Work Profile",
    "firstName": "John",
    ...
}
```

---

## 6. Update Profile (Requires Authentication)
**Method:** PUT  
**URL:** `http://localhost:9090/api/profiles/{profileId}`  
**Headers:** 
- Content-Type: application/json
- Authorization: Bearer YOUR_TOKEN_HERE

**Body (JSON):**
```json
{
    "profileName": "Work Profile Updated",
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.updated@company.com",
    "phone": "+1234567890",
    "address": "456 New Street",
    "city": "Boston",
    "state": "MA",
    "zipCode": "02101",
    "country": "USA",
    "dateOfBirth": "1990-01-15",
    "company": "New Tech Corp",
    "jobTitle": "Senior Software Engineer"
}
```

**Expected Response (200 OK):**
```json
{
    "id": "65abc123def...",
    "profileName": "Work Profile Updated",
    "firstName": "John",
    "lastName": "Doe",
    ...
}
```

---

## 7. Delete Profile (Requires Authentication)
**Method:** DELETE  
**URL:** `http://localhost:9090/api/profiles/{profileId}`  
**Headers:** 
- Authorization: Bearer YOUR_TOKEN_HERE

**Expected Response (200 OK):**
```
"Profile deleted successfully"
```

---

## Important Notes:

1. **JWT Token:** After login or register, copy the `token` value
2. **Authorization Header:** For protected endpoints, add: `Bearer YOUR_TOKEN_HERE`
3. **Replace `YOUR_TOKEN_HERE`** with actual token from login/register response
4. **Replace `{profileId}`** with actual profile ID from create/get response
5. **MongoDB:** Data is stored in MongoDB Atlas

---

## Common Errors:

- **401 Unauthorized:** Missing or invalid JWT token
- **400 Bad Request:** Invalid input data or duplicate username/email
- **404 Not Found:** Profile ID not found
- **403 Forbidden:** Trying to access someone else's profile
