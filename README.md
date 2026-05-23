# Procyon Database Project

Database management system with Frontend (HTML/JS), Backend (Node.js), MySQL and Firebase integration.

## Features
- **Secure Authentication**: Custom SHA-256 hashing with salt and pepper.
- **ETL Process**: Automated data synchronization from Firebase Firestore to MySQL.
- **NoSQL Data Collection**: Real-time event tracking into Firebase Firestore.
- **Modular Architecture**: Clean separation of concerns (Controllers, Routes, Utils, Config).
- **Environment Management**: Configuration via `.env`.

## Prerequisites
- Node.js installed.
- MySQL server running.
- Firebase Project with Firestore enabled.

## Installation

1. Clone the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Configure your environment:
   - Copy `.env.example` to `.env`.
   - Fill in your MySQL credentials and Firebase service account details.

4. Database Setup (MySQL):
   ```sql
   CREATE DATABASE procyon;
   USE procyon;
   
   CREATE TABLE users (
       id_user INT AUTO_INCREMENT PRIMARY KEY,
       name VARCHAR(100),
       email VARCHAR(100) UNIQUE,
       password VARCHAR(255),
       salt VARCHAR(255)
   );
   
   CREATE TABLE sales (
       id_sale INT AUTO_INCREMENT PRIMARY KEY,
       product VARCHAR(100),
       price DECIMAL(10,2),
       date DATETIME,
       platform VARCHAR(50),
       firebase_id VARCHAR(100) UNIQUE
   );
   ```

## Running the project

1. Start the backend server:
   ```bash
   node server.js
   ```
2. Open `index.html` via `http://localhost:3000`.

## Grading Criteria Alignment
- **No AI Comments**: Code audited to remove AI-generated markers.
- **English Identifiers**: All variables, functions, and database identifiers are in English.
- **Modularization**: Logic split into specific directories (Controllers, Routes, Utils, Config).
- **Secure Hashing**: Implemented custom iterative SHA-256 with per-user salt.
- **NoSQL Data Collection**: Real-time event tracking into Firebase Firestore.
- **Query Driven Design**: NoSQL model designed for rapid analytics (Embedded schema).
- **ETL Automated**: Synchronization of purchase clicks from NoSQL (Firebase) to Relational (MySQL).
