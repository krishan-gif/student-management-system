const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json()); // JSON data read කරන්න

// MySQL Database Connection එක
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root', // ඔයාගේ MySQL username එක
    password: 'root', // ඔයාගේ MySQL password එක දෙන්න
    database: 'student_db'
});

db.connect((err) => {
    if (err) {
        console.error('Database connection failed: ' + err.stack);
        return;
    }
    console.log('Connected to MySQL database.');
});

// 1. Get all students (හැම student කෙනෙක්ම බලාගන්න)
app.get('/api/students', (req, res) => {
    const sql = "SELECT * FROM students";
    db.query(sql, (err, result) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json(result);
    });
});

// 2. Add a new student (අලුත් student කෙනෙක් ඇතුලත් කරන්න)
app.post('/api/students', (req, res) => {
    const sql = "INSERT INTO students (`name`, `email`, `birthday`, `age`, `course`, `faculty`, `phone`, `batch`, `start_date`, `end_date`) VALUES (?)";
    const values = [
        req.body.name,
        req.body.email,
        req.body.birthday,
        req.body.age,
        req.body.course,
        req.body.faculty,
        req.body.phone,
        req.body.batch,
        req.body.start_date,
        req.body.end_date

    ];
    
    db.query(sql, [values], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.status(201).json("Student added successfully!");
    });
});

// 3. Delete a student (ළමයෙක්ව මකා දැමීම)
app.delete('/api/students/:id', (req, res) => {
    const sql = "DELETE FROM students WHERE id = ?";
    const id = req.params.id; // URL එකෙන් එන ID එක ගන්නවා
    
    db.query(sql, [id], (err, result) => {
        if (err) return res.status(500).json(err);
        return res.status(200).json("Student deleted successfully!");
    });
});

// Server එක start කිරීම
app.listen(5000, () => {
    console.log("Backend server is running on port 5000");
});