# 🎓 Student Management System

A Full-Stack web application built to manage university/institute student records efficiently. This system allows users to Create, Read, Update, and Delete (CRUD) student information, along with a real-time summary dashboard and an interactive search functionality.

## ✨ Features

* **Full CRUD Operations:** Add, View, Update, and Delete student details effortlessly.
* **Smart Search Bar:** Instantly filter students using any detail (ID, Name, Course, Phone, etc.).
* **Real-time Summary Dashboard:** Displays the Total number of students and breakdowns by Batches and Faculties (FOB, FOC, FOE).
* **Interactive 3D UI:** Modern elevated buttons, cards, and a clean user interface with a custom background.
* **Data Validation:** Pre-defined course dropdown selections to prevent typing errors.

## 🛠️ Tech Stack

* **Frontend:** React.js, Vite, Axios, Custom CSS
* **Backend:** Node.js, Express.js, Cors
* **Database:** MySQL

## 🚀 How to Run Locally

Follow these step-by-step instructions to set up the project on your local machine.

### 1. Database Setup
Create a MySQL database named `student_db` and run the following SQL query to create the required table:

```sql
CREATE TABLE students (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100),
  email VARCHAR(100),
  birthday DATE,
  age INT,
  course VARCHAR(100),
  faculty VARCHAR(50),
  phone VARCHAR(15),
  batch VARCHAR(50),
  start_date DATE,
  end_date DATE
);
```

### 2. Backend Setup
Open a terminal, navigate to the `backend` folder, install dependencies, and start the server:
```bash
cd backend
npm install
node server.js
```
*(The backend server will run on `http://localhost:5000`)*

### 3. Frontend Setup
Open a new terminal, navigate to the `frontend` folder, install dependencies, and start the React development server:
```bash
cd frontend
npm install
npm run dev
```
*(The frontend will run on the URL provided by Vite, usually `http://localhost:5173`)*

---
*Developed as a full-stack learning project to understand React, Node.js, and MySQL integration.*
<img width="1920" height="1020" alt="Screenshot 2026-06-19 001104" src="https://github.com/user-attachments/assets/b911c21d-6254-4766-9057-f5ef6c238631" />
<img width="1920" height="1020" alt="Screenshot 2026-06-19 001120" src="https://github.com/user-attachments/assets/225568ac-dda2-4aaf-bf4f-1ac64852f0bd" />
<img width="1920" height="1020" alt="Screenshot 2026-06-19 001138" src="https://github.com/user-attachments/assets/b5a7ce91-db58-4bce-80b6-cdba059d33e6" />
<img width="1920" height="1020" alt="Screenshot 2026-06-19 001152" src="https://github.com/user-attachments/assets/424bba93-26f1-4e02-b091-ff1e04d5fd8b" />
