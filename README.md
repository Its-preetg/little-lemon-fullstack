# 🍋 Little Lemon Restaurant — Full-Stack Booking & Menu App

A responsive full-stack web application built with **React**, **Python**, **Django**, and **Django REST Framework**. Users can browse a categorized Mediterranean menu with dish imagery and submit validated table reservations backed by a relational SQL database that prevents double-booking conflicts.

## ✨ Features
- **Dynamic Menu & Category Filtering:** Fetches menu items from a RESTful API with instant client-side filtering across Starters, Mains, Desserts, and Drinks.
- **Table Reservation System:** Accessible, validated booking form supporting guest count, date, and time-slot selection.
- **Double-Booking Prevention:** Database-level `unique_together` constraint (`booking_date` + `booking_slot`) paired with real-time error feedback in React.
- **Admin Dashboard:** Full Django Admin integration for managing menu items, pricing, image paths, and customer reservations.

## 🛠️ Tech Stack
- **Front End:** React, JavaScript (ES6+), HTML5, CSS3 (Grid & Flexbox)
- **Back End:** Python, Django, Django REST Framework (DRF), `django-cors-headers`
- **Database:** SQLite (relational schema with unique composite constraints)

## 🚀 Local Setup & Installation

### 1. Clone the Repository
```bash
git clone https://github.com
cd little-lemon-fullstack
```

### 2. Back-End Setup (Django)
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
The API will run at `http://localhost:8000/api/` and the admin panel at `http://localhost:8000/admin/`.

### 3. Front-End Setup (React)
Open a second terminal window:
```bash
cd frontend
npm install
npm start
```
The application will open at `http://localhost:3000`.

## 🔌 API Endpoints

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/menu/` | Retrieve all menu items |
| `POST` | `/api/menu/` | Add a new menu item |
| `GET` | `/api/bookings/` | Retrieve all upcoming table reservations |
| `POST` | `/api/bookings/` | Create a new reservation (rejects duplicate date/slot) |
