# 📚 Information Storage and Retrieval System for Engineering Books Inventory

## Project Overview

This project was developed as part of the CSC522 Information Storage and Retrieval course. It demonstrates the implementation of an engineering books inventory management system using React for the frontend, Express and Node.js for the backend, and SQLite for persistent data storage. The system supports efficient searching, filtering, retrieval, and presentation of engineering book records through a responsive web interface.

A full-stack web application developed using **React.js**, **Node.js**, **Express.js**, and **SQLite** for managing and retrieving engineering books. The system allows users to search, filter, and view engineering book information stored in a SQLite database through a responsive and user-friendly interface.

---

# Features

- Search books by:
  - Title
  - Author
  - Subject
  - Keywords
  - ISBN

- Filter books by:
  - Subject
  - Language
  - Status
  - Number of Pages
  - Publication Year

- Display book information using responsive cards.

- View complete book information in a popup modal.

- Store all records inside a SQLite database.

- Automatically reflect database updates after refreshing the application.

- Mobile responsive interface.

---

# Technologies Used

## Frontend

- React.js
- HTML5
- CSS3
- JavaScript

## Backend

- Node.js
- Express.js

## Database

- SQLite3

---

# Project Structure

```text
CSC522_ISR_ENGINEERING
│
├── backend
│
├── frontend
│
├── package.json
│
├── README.md
│
└── .gitignore
```

---

# Root Folder

The root directory contains the overall project configuration.

### package.json

Contains project scripts such as:

- Running both frontend and backend
- Building the React application
- Render deployment configuration

---

# Backend Folder

The backend handles all server-side operations.

```text
backend
│
├── database
├── uploads
├── package.json
└── server.js
```

---

## server.js

This is the main server file.

Responsibilities include:

- Starting the Express server
- Connecting to SQLite
- Creating the Books table
- Importing data from CSV into SQLite
- Serving API endpoints
- Serving uploaded book cover images
- Serving the React production build

---

## package.json

Contains all backend dependencies.

Examples include:

- express
- sqlite3
- cors
- csv-parser
- dotenv

---

## database Folder

Stores all database-related files.

### book_inventory.db

The SQLite database containing all engineering book records.

---

### books.csv

Contains the original engineering book dataset imported into SQLite.

---

### books.xlsx

Editable spreadsheet version of the dataset.

---

## uploads Folder

Contains all book cover images.

Each filename stored inside the **CoverImage** column of the SQLite database corresponds to an image inside this folder.

Example:

```
clean_code.jpg
```

is referenced by

```
CoverImage = clean_code.jpg
```

---

# Frontend Folder

Contains the React application.

```text
frontend
│
├── public
├── src
├── package.json
└── build
```

---

## public Folder

Contains public files served directly by React.

---

## src Folder

Contains the application's source code.

---

### Pages

Contains the React pages.

Current page:

```
Home.jsx
```

Responsibilities:

- Fetch books from the backend
- Search books
- Filter books
- Display book cards
- Display popup modal
- Handle user interaction

---

### CSS

Contains stylesheet files.

Current stylesheet:

```
Home.css
```

Responsibilities:

- Responsive layout
- Card design
- Modal styling
- Search section styling
- Filter styling
- Mobile responsiveness

---

### App.js

Loads the Home component.

Acts as the application's entry page.

---

### index.js

Renders the React application into the browser.

---

### package.json

Contains all frontend dependencies.

Examples include:

- React
- React DOM
- React Scripts

---

## build Folder

Generated automatically after running:

```
npm run build
```

Contains the production-ready React application that Express serves on Render.

---

# API Endpoints

## GET /

Loads the React application.

---

## GET /api/books

Returns engineering books from the SQLite database.

Supports:

- Search
- Subject filtering
- Language filtering
- Status filtering
- Page filtering
- Year filtering
- Result limits

---

## GET /api/subjects

Returns all unique subjects.

---

## GET /api/languages

Returns all available languages.

---

## GET /api/statuses

Returns all available book statuses.

---

# Database Schema

The Books table contains the following fields:

- BookID
- Title
- Author
- Genre
- Subject
- ISBN
- Publisher
- Year
- Pages
- Language
- Keywords
- Description
- CoverImage
- Status
- DateAdded
- Rating

---

# How to Run the Project

## Install Dependencies

Root

```bash
npm install
```

Backend

```bash
cd backend
npm install
```

Frontend

```bash
cd ../frontend
npm install
```

---

## Start Development

From the root folder:

```bash
npm run dev
```

---

## Production Build

```bash
npm run build
```

---

## Start Server

```bash
npm start
```

---

# Deployment

The project is configured for deployment on **Render**.

Deployment process:

```
GitHub
      ↓
Render
      ↓
Node.js Server
      ↓
Express
      ↓
SQLite Database
      ↓
React Frontend
```

---

# Author

**Joshua Oluferonmi**

Department of Computer Engineering

CSC522 — Information Storage and Retrieval

---

# License

This project was developed for educational purposes.