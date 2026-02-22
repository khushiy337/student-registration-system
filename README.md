# 🎓 Student Registration System

A full-stack web application that allows students to register their details securely.  
Built using **HTML, CSS, Node.js, Express, and MySQL**.

---

## 🚀 Features

- Student Registration Form
- Input Validation
- Secure Password Hashing using bcrypt
- MySQL Database Storage
- Environment Variables using dotenv
- Responsive UI

---

## 🛠️ Tech Stack

- Frontend: HTML, CSS
- Backend: Node.js, Express.js
- Database: MySQL
- Security: bcrypt
- Environment Config: dotenv

---

## 📂 Project Structure

```
student-registration-system
│
├── public
│   ├── index.html
│   └── style.css
│
├── server.js
├── package.json
├── .env
└── README.md
```

---

## ⚙️ Installation

1. Clone the repository

```
git clone https://github.com/khushiy337/student-registration-system.git
```

2. Install dependencies

```
npm install
```

3. Create a `.env` file

```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=student_db
PORT=3000
```

4. Start the server

```
node server.js
```

5. Open in browser:

```
http://localhost:3000
```

---

## 🔐 Security

Passwords are hashed using **bcrypt** before storing in the database.

---

## 📌 Author

Khushi Yadav  
GitHub: https://github.com/khushiy337