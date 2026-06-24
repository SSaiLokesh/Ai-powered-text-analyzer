# AI-Powered Text Analyzer - React Frontend

This folder contains the modern user interface for the AI-Powered Text Analyzer project. It is built using **React JS** and **Vite** for fast, optimized, client-side execution.

---

## Features
- **Responsive Workspace**: Designed with a sleek, dark-themed layout that adapts to all screen sizes.
- **Real-time Counter**: Tracks word and character lengths as you type.
- **Fast Analysis Summary**: Highlights sentiment polarity, character statistics, sentence breakdowns, and vocabulary weights instantly.
- **Quick-test Presets**: Includes preloaded positive, negative, and neutral templates for rapid verification.
- **Interactive History Log**: Side panel displays previously saved reports from the MySQL database with complete delete triggers.

---

## Setup & Run Instructions

### 1. Install Dependencies
Make sure you have [Node.js](https://nodejs.org/) installed. Navigate to the `frontend/` directory in your terminal and run:

```bash
npm install
```

This installs React, Vite, and other configuration scripts.

### 2. Run the App Locally
Start the local development server:

```bash
npm run dev
```

The frontend will run on **`http://localhost:3000/`**. Open this URL in your web browser.

---

## Configuration Details
- **API Connection**: The frontend is preconfigured to call the Flask backend at `http://127.0.0.1:5000/` using standard JavaScript `fetch` API.
- **Routing & CORS**: Ensure the Flask server is running concurrently on port 5000 with CORS activated so that requests succeed.
