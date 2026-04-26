# 🎬 Complete Backend API | Node.js, Express, JWT, Prisma, PostgreSQL

A fully functional backend API built using modern technologies and best practices. This project includes authentication, movie management, and a personalized watchlist system.

---

## 📋 Table of Contents

* Introduction
* Tech Stack
* Features
* Quick Start
* API Endpoints
* Database Schema
* Deployment

---

## 🚀 Introduction

This project demonstrates how to build a complete RESTful API from scratch using Node.js and modern backend tools.

It includes:

* 🔐 Secure Authentication System (JWT-based)
* 🎬 Movie Management (Full CRUD)
* 📺 Watchlist System (Personal tracking with ratings & status)

The goal is to provide a **production-ready backend structure** with clean architecture, validation, and security.

---

## ⚙️ Tech Stack

* **Node.js** – Server-side runtime
* **Express.js** – Web framework
* **JWT** – Authentication & authorization
* **Prisma ORM** – Database management
* **PostgreSQL** – Relational database
* **Zod** – Request validation
* **bcryptjs** – Password hashing
* **dotenv** – Environment variables

---

## ⚡️ Features

### 🔐 Authentication System

* User Registration with validation
* User Login with JWT token
* Secure password hashing
* Protected routes using middleware

---

### 🎬 Movie Management

* Full CRUD operations
* Store movie details (title, overview, year, genres, runtime, poster)
* Associate movies with users
* Filtering & searching support

---

### 📺 Watchlist System

* Add movies to watchlist
* Track status (PLANNED, WATCHING, COMPLETED, DROPPED)
* Add rating (1–10) and notes
* Update watchlist items
* Remove items

---

### 🛠️ Additional Features

* Request validation using Zod
* Centralized error handling
* JWT authentication middleware
* Database migrations with Prisma
* Optional database seeding

---

## 👌 Quick Start

### 📌 Prerequisites

* Node.js (v18+ recommended)
* PostgreSQL
* Git

---

### 📦 Installation

```bash
git clone <your-repo-url>
cd <project-folder>
npm install
```

---

### ⚙️ Environment Variables

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://username:password@localhost:5432/database_name"
JWT_SECRET="your-secret-key"
PORT=5001
```

---

### 🗄️ Database Setup

```bash
npx prisma migrate dev
```

(Optional)

```bash
npm run seed
```

---

### ▶️ Run the Server

```bash
npm run dev
```

API will run on:

```
http://localhost:5001
```

---

## 🔌 API Endpoints

### 🔐 Authentication

* `POST /auth/register` → Register user
* `POST /auth/login` → Login user
* `POST /auth/logout` → Logout user

---

### 🎬 Movies

* `GET /movies` → Get all movies
* `POST /movies` → Create movie
* `PUT /movies/:id` → Update movie
* `DELETE /movies/:id` → Delete movie

---

### 📺 Watchlist (Protected)

* `POST /watchlist` → Add to watchlist
* `PUT /watchlist/:id` → Update item
* `DELETE /watchlist/:id` → Remove item

---

## 🗄️ Database Schema

### 👤 User

* `id` (UUID)
* `name`
* `email` (unique)
* `password` (hashed)
* `createdAt`

---

### 🎬 Movie

* `id` (UUID)
* `title`
* `overview`
* `releaseYear`
* `genres` (array)
* `runtime`
* `posterUrl`
* `createdBy`
* `createdAt`

---

### 📺 WatchlistItem

* `id` (UUID)
* `userId`
* `movieId`
* `status` (PLANNED, WATCHING, COMPLETED, DROPPED)
* `rating` (optional)
* `notes` (optional)
* `createdAt`
* `updatedAt`

## 📝 License

This project is open-source and available under the MIT License.
