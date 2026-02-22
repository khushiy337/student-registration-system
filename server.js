require("dotenv").config();

const express = require("express");
const mysql = require("mysql2");
const bcrypt = require("bcrypt");
const bodyParser = require("body-parser");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));

// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.log("Database connection failed:", err);
    } else {
        console.log("Connected to MySQL");
    }
});

// Email validation
function isValidEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Register Route
app.post("/register", async (req, res) => {

    const { full_name, roll_number, email, password, address } = req.body;

    // Required fields validation
    if (!full_name || !roll_number || !email || !password || !address) {
        return res.send("All fields are required!");
    }

    // Email validation
    if (!isValidEmail(email)) {
        return res.send("Invalid email format!");
    }

    try {
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        const sql = `
            INSERT INTO students 
            (full_name, roll_number, email, password, address) 
            VALUES (?, ?, ?, ?, ?)
        `;

        db.query(sql, 
            [full_name, roll_number, email, hashedPassword, address], 
            (err, result) => {
                if (err) {
                    console.log(err);
                    return res.send("Error saving data!");
                }
                res.send("Student Registered Successfully!");
            }
        );

    } catch (error) {
        console.log(error);
        res.send("Server error!");
    }
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});