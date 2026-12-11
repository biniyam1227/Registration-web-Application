
# 🎓 EduManage – Student Management System

A modern Student Management System built using HTML, CSS, JavaScript, Node.js, Express.js, and MySQL.

EduManage allows administrators to register students, view student records, update student information, and delete student records through a professional dashboard.

---

## 📌 Project Overview

EduManage is a full-stack CRUD application designed to demonstrate how frontend applications communicate with backend servers and relational databases.

### Main Features

- Register new students.
- Display all registered students.
- Update student information.
- Delete student records.
- Dynamic dashboard statistics.
- Responsive admin dashboard.
- MySQL relational database integration.
- RESTful API endpoints.
- Confirmation before deleting records.
- Error handling and HTTP status codes.

---

## 🛠️ Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Fetch API

### Backend
- Node.js
- Express.js
- MySQL2

### Database
- MySQL
- phpMyAdmin (optional database management tool)

### Development Tools
- Visual Studio Code
- XAMPP
- Postman
- Git and GitHub

---

## 📂 Project Structure

```text
student-crud/
│
├── server.js
│
├── index.html
│
├── style.css
│
├── script.js
│
|
│
├── package.json
│
└── README.md
```
---

## ⚙️ Installation and Setup

### Step 1: Clone the Repository

```bash
git clone https://github.com/your-username/student-crud.git
```

Navigate to the project:

```bash
cd student-crud
```

### Step 2: Initialize Node.js

```bash
npm init -y
```

### Step 3: Install Dependencies

```bash
npm install express mysql2
```

### Step 4: Configure MySQL Database

Start MySQL using XAMPP or your MySQL server.

Open phpMyAdmin and create the database:

```sql
CREATE DATABASE student_db;

USE student_db;
```

Create the students table:

```sql
CREATE TABLE students (
    id INT AUTO_INCREMENT PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    course VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Step 5: Configure Database Connection

Open your database configuration file:

`database/db.js`

```javascript
const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "student_db"
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed", err);
    } else {
        console.log("Database connected successfully");
    }
});

module.exports = db;
```

Update the database credentials according to your MySQL configuration.

### Step 6: Start the Server

```bash
node server.js
```

Expected terminal output:

```text
Database connected successfully
Server is running on port 4000
```

### Step 7: Open the Application

Open your browser:

```text
http://localhost:4000/
```

---

## 🔄 CRUD Operations

CRUD represents four fundamental database operations.

| Operation | HTTP Method | SQL Command |
|---|---|---|
| Create | POST | INSERT |
| Read | GET | SELECT |
| Update | PUT | UPDATE |
| Delete | DELETE | DELETE |

### 1. Create Student

Register a new student.

**Endpoint:**

```http
POST /add-student
```

Request Body:*

```json
{
    "fullname": "Abebe Kebede",
    "email": "abebe@gmail.com",
    "course": "Computer Science"
}
```
### 2. Read Students
Retrieve all registered students.
**Endpoint:**
```http
GET /students
```
### 3. Update Student
Update existing student information.
Endpoint:
```http
PUT /students/:id
```

Request Body:
```json
{
    "fullname": "Abebe Tesfaye",
    "email": "abebe@gmail.com",
    "course": "Software Engineering"
}
```
### 4. Delete Student
Delete a student using their ID.
Endpoint:
```http
DELETE /students/:id
```
Example:
```http
DELETE /students/1
```
---
## 🌐 API Endpoints Summary
1 POST | `/add-student` | Register student |
2 GET | `/students` | Retrieve all students |
3 PUT | `/students/:id` | Update student |
4 DELETE | `/students/:id` | Delete student |

---

## 🗄️ Database Design

### Students Table
1 id | INT | Primary key |AUTO INCREMENT
2 fullname | VARCHAR(100) | Student name |
3 email | VARCHAR(100) | Student email |
4 course | VARCHAR(100) | Student course |
5 created_at | TIMESTAMP | Registration date |

---

## 🧠 Important Backend Concepts

This project demonstrates the following backend development concepts:

1. Express.js server configuration.
2. HTTP request and response.
3. Express middleware.
4. REST API development.
5. MySQL database connection.
6. SQL CRUD operations.
7. `req.body` for request data.
8. `req.params` for URL parameters.
9. JavaScript Fetch API.
10. Asynchronous JavaScript using async/await.
11. Error handling.
12. Relational database fundamentals.

---

## 🧪 Testing

You can test the backend API using:
- Browser (GET requests)
For POST and PUT requests, use JSON request bodies.
Example:

```json
{
    "fullname": "Abebe Kebede",
    "email": "abebe@gmail.com",
    "course": "Computer Science"
}
```

---

## 🔒 Security and Improvements

For production applications, consider implementing:

- Input validation.
- Environment variables for database credentials.
- SQL injection protection using parameterized queries.
- User authentication and authorization.
- Password hashing.
- Centralized error handling.
- Database connection pooling.
- Pagination and search functionality.

---

## 🚀 Future Improvements

Possible future features include:

- Admin login and registration.
- Student profile management.
- Student search and filtering.
- Pagination.
- Image upload.
- Course management.
- Student attendance management.
- Export student information to PDF or Excel.

---

## 👨‍💻 Author

1 Developer: Biniyam Worku

2 Project: EduManage – Student Management System

3 Category: Full-Stack Web Development

3 Backend: Node.js and Express.js

4 Database: MySQL

---

## 📜 License

This project is available for educational and learning purposes.
