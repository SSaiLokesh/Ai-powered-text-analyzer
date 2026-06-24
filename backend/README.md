# AI-Powered Text Analyzer - Python Flask Backend

This folder contains the backend services for the AI-Powered Text Analyzer project. It is built using **Python Flask**, **MySQL**, and **TextBlob** (for sentiment analysis).

---

## Prerequisites
Ensure you have the following installed on your machine:
- Python 3.8 or above
- MySQL Server

---

## Setup & Run Instructions

### 1. Database Setup
The backend is designed to **automatically** check, create the database (`text_analyzer_db`), and create the table (`analysis_history`) when it starts. However, you must specify your MySQL root credentials first.

1. Open `backend/db.py`.
2. Locate the `DB_CONFIG` dictionary:
   ```python
   DB_CONFIG = {
       "host": "localhost",
       "user": "root",
       "password": "",  # Change this to your local MySQL password
   }
   ```
3. Update `"password"` with your local MySQL password. If your MySQL server requires a different username, update `"user"` as well.
4. Ensure your local MySQL server is running.

#### Manual Table Creation Query (Optional)
If you prefer to create the database and table manually, you can execute the following SQL query in your MySQL Workbench or CLI:

```sql
-- Create the database
CREATE DATABASE IF NOT EXISTS text_analyzer_db;

-- Select the database
USE text_analyzer_db;

-- Create the table
CREATE TABLE IF NOT EXISTS analysis_history (
    id INT AUTO_INCREMENT PRIMARY KEY,
    input_text TEXT NOT NULL,
    sentiment VARCHAR(50) NOT NULL,
    word_count INT NOT NULL,
    character_count INT NOT NULL,
    sentence_count INT NOT NULL,
    keywords TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 2. Install Dependencies
Navigate to the `backend/` directory in your terminal and install the required packages:

```bash
pip install -r requirements.txt
```

### 3. Run the Flask App
Start the Flask development server:

```bash
python app.py
```

The backend server will run on `http://127.0.0.1:5000/`.

---

## API Endpoints

### 1. POST `/analyze`
Analyzes text, saves the results to the database, and returns the stats.
- **Request Headers**: `Content-Type: application/json`
- **Request Body**:
  ```json
  {
    "text": "I really love using this AI-powered text analyzer! It is incredibly fast and useful."
  }
  ```
- **Response**:
  ```json
  {
    "id": 1,
    "input_text": "I really love using this AI-powered text analyzer! It is incredibly fast and useful.",
    "sentiment": "Positive",
    "word_count": 13,
    "character_count": 83,
    "sentence_count": 2,
    "most_frequent_words": [
      { "word": "really", "count": 1 },
      { "word": "love", "count": 1 },
      { "word": "using", "count": 1 },
      { "word": "powered", "count": 1 },
      { "word": "text", "count": 1 }
    ],
    "keywords": ["really", "love", "using", "powered", "text"]
  }
  ```

### 2. GET `/history`
Fetches all previously analyzed records stored in the MySQL database.
- **Response**: A JSON array of previous analysis details.

### 3. DELETE `/history/<id>`
Deletes a specific analysis record from the database.
- **Response**:
  ```json
  {
    "success": true,
    "message": "History item 1 deleted successfully."
  }
  ```
