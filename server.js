const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');

const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Chelloanbu@46',
  database: 'college_admission'
});

db.connect(function(error) {
  if (error) {
    console.error('database connection failed:', error);
    return;
  } else {
    console.log('Connected to MySQL!.');
  }
});
const port = 3000;

app.get('/', (req, res) => {
  res.send('College Admission Server is Working');
});
app.post('/students',function(req, res) {
    const student = req.body;

    const sql = 'INSERT INTO students (student_name, email, date_of_birth, gender, phone_number, guardian_name, parent_phone_number, age, department) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)';

    const values = [student.studentName, student.email, student.dateOfBirth, student.gender, student.phoneNumber, student.guardianName, student.parentPhoneNumber, student.age, student.department];

    db.query(sql, values, function(error, results) {
        if (error) {
            console.error('Error inserting student data:', error);
            res.status(500).json({ 
                error: 'Failed to insert student data' });
            return;
        }

    console.log(student);

    res.json({
        message: 'Student data received!'
    });
  });
}); 
app.listen(port,function(){ 
    console.log('Server is running on port ' + port);
});
