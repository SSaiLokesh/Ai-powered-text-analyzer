# AI-Powered Text Analyzer (Full-Stack Application)

A modern, full-stack web application designed to analyze text metrics and sentiment polarity in real-time. Users can input text to extract details like sentence, word, and character counts, identify keywords, evaluate sentiment (positive/negative/neutral), save results to a local MySQL history log, and delete previous records.

---

## Folder Structure

```
ai-powered-text-analyzer/
│
├── backend/
│   ├── app.py           # Flask server entry and REST API endpoints
│   ├── db.py            # MySQL database initialization and queries
│   ├── analyzer.py      # Core NLP parsing & TextBlob sentiment mapping
│   ├── requirements.txt # Python package list
│   └── README.md        # Detailed backend execution guide
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx      # Main React component
│   │   ├── App.css      # Premium dark-theme styling
│   │   └── main.jsx     # Vite client entry point
│   ├── package.json     # Node.js configurations
│   ├── index.html       # HTML scaffold
│   ├── vite.config.js   # Vite configuration
│   └── README.md        # Detailed frontend execution guide
│
└── README.md            # Master project guide (This file)
```

---

## 🛠️ Step-by-Step Installation & Launch

### 1. Database Setup (MySQL)
The backend automatically creates the database and table upon startup. However, you must update the MySQL password in the code to match your system.

1. Open `backend/db.py`.
2. Edit the `DB_CONFIG` dictionary with your local password:
   ```python
   DB_CONFIG = {
       "host": "localhost",
       "user": "root",
       "password": "YOUR_MYSQL_PASSWORD",  # <-- Replace with your MySQL password
   }
   ```
3. Make sure your local MySQL Server service is running.

*(Optional)* If you want to create the database/table manually, run this query in your SQL terminal:
```sql
CREATE DATABASE IF NOT EXISTS text_analyzer_db;
USE text_analyzer_db;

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

---

### 2. Start the Backend (Python Flask)
1. Open a terminal and navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Install Python dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Launch the server:
   ```bash
   python app.py
   ```
   *The backend server will run on `http://127.0.0.1:5000`.*

---

### 3. Start the Frontend (React Vite)
1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install Node.js packages:
   ```bash
   npm install
   ```
3. Launch the development server:
   ```bash
   npm run dev
   ```
   *The frontend client will run on `http://localhost:3000`.*

---

## 📝 Sample Input and Output

### Sample Input (Entered in UI)
> *"I absolutely love this new text analyzer! It is incredibly fast, easy to use, and the user interface looks fantastic. Highly recommended for everyone!"*

### JSON Response (Output from `/analyze`)
```json
{
  "id": 1,
  "input_text": "I absolutely love this new text analyzer! It is incredibly fast, easy to use, and the user interface looks fantastic. Highly recommended for everyone!",
  "sentiment": "Positive",
  "word_count": 23,
  "character_count": 147,
  "sentence_count": 3,
  "most_frequent_words": [
    { "word": "absolutely", "count": 1 },
    { "word": "love", "count": 1 },
    { "word": "text", "count": 1 },
    { "word": "analyzer", "count": 1 },
    { "word": "incredibly", "count": 1 }
  ],
  "keywords": [
    "absolutely",
    "love",
    "text",
    "analyzer",
    "incredibly"
  ]
}
```

---

## 📄 Project Explanation for Resume

**Title**: AI-Powered Text Analyzer & Sentiment Tracker
**Tech Stack**: React JS, Python Flask, MySQL, TextBlob (NLP), REST APIs, CSS, Vite.

- **Description**: Designed and built a full-stack web dashboard that processes raw text inputs to deliver live analysis of metrics (word, character, sentence count) and polarity-based sentiment estimation.
- **Backend**: Implemented a RESTful Python Flask backend configured with CORS, using the `TextBlob` library for sentiment analysis and custom tokenization algorithms for statistical parsing.
- **Database**: Engineered a MySQL storage solution with the `mysql-connector-python` API to archive execution history logs, including automated table synchronization.
- **Frontend**: Created an interactive React single-page interface using glassmorphic dark-mode CSS tokens, dynamic state management, and real-time word/character count feedback.

---

## 💬 Interview Q&A Explanation (Simple Words)

**Question**: *"Can you explain how this project works from start to finish?"*

**Answer**:
> "Sure! This is a web application where a user can paste any text to get a breakdown of its features and emotional tone (positive, negative, or neutral).
>
> 1. **The Frontend**: The user types text into a text box on the React interface. As they type, it shows live word and character counts. When they click 'Analyze', the text is sent to our backend server using a standard HTTP POST request.
> 2. **The Backend**: We have a Flask server running in Python. When it receives the text, it runs it through an NLP library called `TextBlob` to calculate whether the text sounds happy, sad, or neutral (its sentiment). It also calculates counts (words, characters, sentences) and extracts the most common words and keywords.
> 3. **The Database**: The server saves this analysis (input text, counts, sentiment, and keywords) inside a MySQL table named `analysis_history` so it isn't lost when we refresh.
> 4. **Display**: The server returns the final analysis as JSON, and the React frontend updates to show visual cards for statistics and color-coded tags for the sentiment. It also refreshes the history list on the right, where the user can click on any past analysis to view details or click a trash icon to delete it."
