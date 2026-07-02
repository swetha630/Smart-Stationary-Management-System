# 🛒 Smart Campus Stationery Management System

<p align="center">

![React](https://img.shields.io/badge/Frontend-React-61DAFB?logo=react)
![Node.js](https://img.shields.io/badge/Backend-Node.js-339933?logo=node.js)
![Express](https://img.shields.io/badge/Framework-Express-000000?logo=express)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-47A248?logo=mongodb)
![MERN Stack](https://img.shields.io/badge/Stack-MERN-success)


</p>

<p align="center">

A full-stack MERN application that streamlines stationery shop management within a college campus by enabling students to check item availability and allowing administrators to manage inventory and shop operations in real time.

</p>

---

# 📖 Overview

Managing a campus stationery store manually often leads to unnecessary student visits, uncertainty about item availability, and inefficient inventory updates.

The **Smart Campus Stationery Management System** digitizes this process by providing an online platform where students can instantly check shop status and available stationery items, while administrators can securely manage inventory through an intuitive dashboard.

The project improves accessibility, reduces waiting time, and simplifies day-to-day stationery management within educational institutions.

---

# ❗ Problem Statement

Students frequently visit the stationery shop without knowing:

- 🏪 Whether the shop is currently open
- 📚 Whether required stationery items are available
- ⏳ Current inventory status

For administrators, maintaining inventory manually can result in:

- Delayed stock updates
- Inaccurate availability information
- Increased management effort

---

# 💡 Solution

The Smart Campus Stationery Management System provides a centralized platform where:

- 👨‍🎓 Students can view the current shop status.
- 📦 Students can check the availability of stationery items before visiting.
- 👨‍💼 Administrators can securely manage inventory through a dedicated dashboard.
- ⚡ Updates are reflected instantly across the application.

---

# ✨ Key Features

## 👨‍🎓 Student Portal

- 🏪 View current shop status
- 📦 Check stationery availability
- 🔍 Search available items
- 📱 Simple and responsive interface
- 🔓 No login required

---

## 👨‍💼 Admin Portal

- 🔐 Secure Admin Authentication
- ➕ Add new stationery items
- ✏️ Update inventory
- ❌ Remove unavailable products
- 🏪 Update shop status (Open / Closed)
- 📊 Manage inventory from a centralized dashboard

---

# 🏗️ System Architecture

```text
                Student / Admin
                       │
                       ▼
                 React Frontend
                       │
                REST API Requests
                       │
                       ▼
           Node.js + Express Backend
                       │
                       ▼
                  MongoDB Database
                       │
                       ▼
          Shop & Inventory Information
```

---

# 🛠️ Tech Stack

| Category | Technologies |
|-----------|--------------|
| Frontend | React.js |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| API Testing | Thunder Client |
| Version Control | Git & GitHub |

---

# 📂 Project Structure

```text
Smart-Campus-Stationery-Management-System/

│── client/
│── server/
│── models/
│── routes/
│── controllers/
│── middleware/
│── public/
│── package.json
│── README.md
```

---

# ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/swetha630/Smart-Campus-Stationery-Management-System.git
```

### Navigate to the Project

```bash
cd Smart-Campus-Stationery-Management-System
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

### Install Backend Dependencies

```bash
cd ../server
npm install
```

### Configure Environment Variables

Create a `.env` file inside the server directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
JWT_SECRET=your_secret_key
```

### Start the Backend

```bash
npm start
```

### Start the Frontend

```bash
cd ../client
npm start
```

---

# 🚀 Application Workflow

```text
Student Opens Website
        │
        ▼
Checks Shop Status
        │
        ▼
Views Available Stationery
        │
        ▼
Visits Shop Only When Required

-------------------------------

Administrator Login
        │
        ▼
Manage Inventory
        │
        ▼
Update Shop Status
        │
        ▼
Changes Reflected Instantly
```

---

# 📊 Core Functionalities

| Module | Description |
|----------|-------------|
| 👨‍🎓 Student Portal | View shop status and item availability |
| 🔐 Admin Authentication | Secure admin login and access |
| 📦 Inventory Management | Add, update, or remove stationery items |
| 🏪 Shop Management | Update shop availability in real time |
| ⚡ Real-Time Updates | Latest inventory information displayed instantly |

---

---

# 🚀 Future Enhancements

- 📱 Mobile Application
- 🔔 Low Stock Notifications
- 📦 Automated Inventory Tracking
- 💳 Online Payment Integration
- 📄 Order History
- 📊 Analytics Dashboard
- 📧 Email Notifications
- ☁️ Cloud Deployment

---

# 🎯 Learning Outcomes

This project helped me gain practical experience in:

- MERN Stack Development
- REST API Design
- Authentication & Authorization
- MongoDB Database Design
- CRUD Operations
- Frontend State Management
- Full-Stack Application Development

---

# 👩‍💻 Author

## Swetha Mandapuri

**B.E. Artificial Intelligence & Machine Learning**  
Chaitanya Bharathi Institute of Technology (CBIT), Hyderabad

📧 Connect with me:

- GitHub: https://github.com/swetha630
- LinkedIn: https://www.linkedin.com/in/swetha-mandapuri-3346042a3

---

## ⭐ Support

If you found this project useful, consider giving it a ⭐ on GitHub!

Your support motivates me to continue building impactful software solutions.
