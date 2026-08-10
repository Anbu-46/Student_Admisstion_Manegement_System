const express = require('express');
const cors = require('cors');
const { Pool } = require('pg');

const app = express();

app.use(cors());
app.use(express.json());

const db = new Pool({
    host: 'localhost',
    user: 'postgres',
    password: 'Chelloanbu',
    database: 'college_admission',
    port: 5432
});

db.connect(function(error) {
    if (error) {
        console.error('Database connection failed:', error);
        return;
    }

    console.log('Connected to PostgreSQL!');
});

const port = 3000;

app.get('/', function(req, res) {
    res.send('College Admission Server is Working');
});


app.post('/students', function(req, res) {

    const student = req.body;

    const sql = `
        INSERT INTO students
        (student_name, email, date_of_birth, gender, phone_number,
        guardian_name, parent_phone_number, age, department)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
    `;

    const values = [
        student.studentName,
        student.email,
        student.dateOfBirth,
        student.gender,
        student.phoneNumber,
        student.guardianName,
        student.parentPhoneNumber,
        student.age,
        student.department
    ];

    db.query(sql, values, function(error, results) {

        if (error) {
            console.error('Error inserting student data:', error);

            return res.status(500).json({
                error: 'Failed to insert student data'
            });
        }

        console.log(student);

        res.json({
            message: 'Student data received!'
        });
    });
});


app.get('/students', function(req, res) {

    const selectSql = 'SELECT * FROM students';

    db.query(selectSql, function(error, results) {

        if (error) {
            console.error('Error retrieving student data:', error);

            return res.status(500).json({
                error: 'Failed to retrieve student data'
            });
        }

        res.json(results.rows);
    });
});


app.listen(port, function() {
    console.log('Server is running on port ' + port);
});