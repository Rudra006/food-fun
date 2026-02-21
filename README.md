# 🥘 Food & Fun

**Food & Fun** is a premium, full-stack food delivery application designed to provide a seamless and delightful dining experience. Built with a modern technical stack, it features a blazingly fast backend and a stunning, responsive frontend.

---

## ✨ Features

### 👤 For Users
- **Dynamic Menu**: Categorized food items with vibrant visuals and instant filtering.
- **Smart Cart**: Signal-based cart management with real-time total and delivery calculations.
- **Order History**: Track your past orders and their real-time statuses.
- **Premium UI**: Ultra-premium glassmorphism design with smooth micro-animations.

### 👑 For Administrators
- **Admin Dashboard**: A powerful management hub for your entire digital restaurant.
- **Menu Management**: Full CRUD operations for food items and categories.
- **Global Order Control**: View all customer orders and update their statuses (Pending, Confirmed, Delivered, etc.).
- **Role-Based Security**: Secure routes protected by JWT-based Admin Guards.

---

## 🛠️ Technical Stack

- **Backend**: [FastAPI](https://fastapi.tiangolo.com/) (Python)
- **Frontend**: [Angular](https://angular.io/) (TypeScript)
- **Database**: [PostgreSQL](https://www.postgresql.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **ORM**: [SQLAlchemy](https://www.sqlalchemy.org/)
- **Authentication**: JWT (JSON Web Tokens)

---

## 📁 Project Structure

```bash
fastAPI/
├── backend/            # FastAPI Project
│   ├── app/           # Application Logic (Auth, Food, Orders)
│   ├── .env           # Environment Configuration (Hidden)
│   └── requirements.txt
├── frontend/           # Angular Project
│   ├── src/           # Component Source Code
│   └── tailwind.config.js
└── .gitignore          # Version control exclusions
```

---

## 🚀 Getting Started

### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
python seed.py          # Initialize database with test data
PYTHONPATH=. uvicorn app.main:app --reload
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm start               # Serves app at http://localhost:4200
```

### 🔑 Admin Credentials (Test)
- **Email**: `admin@foodfun.com`
- **Password**: `admin123`

---

## 🛡️ License
This project is licensed under the MIT License.

---

*Enjoy the Food & Fun experience!* 🍔🍣🍕
