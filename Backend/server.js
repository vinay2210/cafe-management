// index.js
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql');
const cors = require('cors');

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json());

// Create connection to MySQL database
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: '76611',
  database: 'coffee'
});

db.connect(err => {
  if (err) {
    console.error('Database connection failed:', err.stack);
    return;
  }
  console.log('Connected to MySQL database');
});

// Define the reservation route
app.post('/reserve', (req, res) => {
  const { name, email, phone_number, date, time } = req.body;

  const sql = 'INSERT INTO reserve_table (name, email, phone, date, time) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [name, email, phone_number, date, time], (err, result) => {
    if (err) {
      console.error('Error saving reservation:', err);
      res.status(500).send('Error saving reservation');
    } else {
      res.status(200).send('Reservation successful');
    }
  });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});