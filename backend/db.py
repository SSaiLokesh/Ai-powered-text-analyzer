import mysql.connector
from mysql.connector import Error

# DATABASE CONFIGURATION
# Update the PASSWORD and USER here to match your local MySQL configuration
DB_CONFIG = {
    "host": "localhost",
    "user": "root",
    "password": "",  # Change to your MySQL password, e.g., "password123"
}
DB_NAME = "text_analyzer_db"

def init_db():
    """
    Initializes the MySQL database and table.
    Attempts to connect to MySQL, create the database, and then create the history table.
    """
    connection = None
    try:
        # First, connect to MySQL server without specifying a database to create it if it doesn't exist
        connection = mysql.connector.connect(
            host=DB_CONFIG["host"],
            user=DB_CONFIG["user"],
            password=DB_CONFIG["password"]
        )
        if connection.is_connected():
            cursor = connection.cursor()
            # Create database if it doesn't exist
            cursor.execute(f"CREATE DATABASE IF NOT EXISTS {DB_NAME}")
            print(f"Database '{DB_NAME}' checked/created successfully.")
            cursor.close()
            connection.close()

            # Now, connect to the specific database to create the table
            connection = mysql.connector.connect(
                host=DB_CONFIG["host"],
                user=DB_CONFIG["user"],
                password=DB_CONFIG["password"],
                database=DB_NAME
            )
            cursor = connection.cursor()
            
            # Create table query
            create_table_query = """
            CREATE TABLE IF NOT EXISTS analysis_history (
                id INT AUTO_INCREMENT PRIMARY KEY,
                input_text TEXT NOT NULL,
                sentiment VARCHAR(50) NOT NULL,
                word_count INT NOT NULL,
                character_count INT NOT NULL,
                sentence_count INT NOT NULL,
                keywords TEXT,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
            """
            cursor.execute(create_table_query)
            print("Table 'analysis_history' checked/created successfully.")
            cursor.close()

    except Error as e:
        print(f"Error initializing MySQL database: {e}")
        print("Please ensure your MySQL server is running and credentials in db.py are correct.")
    finally:
        if connection and connection.is_connected():
            connection.close()

def get_db_connection():
    """
    Establishes and returns a connection to the text_analyzer_db database.
    """
    return mysql.connector.connect(
        host=DB_CONFIG["host"],
        user=DB_CONFIG["user"],
        password=DB_CONFIG["password"],
        database=DB_NAME
    )

def save_analysis(input_text, sentiment, word_count, character_count, sentence_count, keywords):
    """
    Saves a text analysis record to the database.
    Returns the ID of the newly inserted record, or None on failure.
    """
    connection = None
    new_id = None
    try:
        connection = get_db_connection()
        cursor = connection.cursor()
        
        # Convert list of keywords to a comma-separated string
        keywords_str = ", ".join(keywords) if isinstance(keywords, list) else keywords

        query = """
        INSERT INTO analysis_history (input_text, sentiment, word_count, character_count, sentence_count, keywords)
        VALUES (%s, %s, %s, %s, %s, %s)
        """
        values = (input_text, sentiment, word_count, character_count, sentence_count, keywords_str)
        
        cursor.execute(query, values)
        connection.commit()
        new_id = cursor.lastrowid
        cursor.close()
    except Error as e:
        print(f"Failed to save analysis: {e}")
    finally:
        if connection and connection.is_connected():
            connection.close()
    return new_id

def get_all_history():
    """
    Retrieves all analysis history, ordered by creation date descending.
    Returns a list of dictionaries containing the records.
    """
    connection = None
    history = []
    try:
        connection = get_db_connection()
        # Use dictionary=True so that results are returned as dictionaries instead of tuples
        cursor = connection.cursor(dictionary=True)
        
        query = "SELECT * FROM analysis_history ORDER BY created_at DESC"
        cursor.execute(query)
        rows = cursor.fetchall()
        
        for row in rows:
            # Convert keywords back to a list of strings
            kw_str = row.get("keywords") or ""
            row["keywords"] = [k.strip() for k in kw_str.split(",") if k.strip()] if kw_str else []
            # Format datetime as string for JSON response
            if row.get("created_at"):
                row["created_at"] = row["created_at"].strftime("%Y-%m-%d %H:%M:%S")
            history.append(row)
            
        cursor.close()
    except Error as e:
        print(f"Failed to fetch history: {e}")
    finally:
        if connection and connection.is_connected():
            connection.close()
    return history

def delete_history_item(item_id):
    """
    Deletes an analysis record by its ID.
    Returns True if deletion was successful, False otherwise.
    """
    connection = None
    success = False
    try:
        connection = get_db_connection()
        cursor = connection.cursor()
        
        query = "DELETE FROM analysis_history WHERE id = %s"
        cursor.execute(query, (item_id,))
        connection.commit()
        
        # Check if any row was affected
        if cursor.rowcount > 0:
            success = True
            
        cursor.close()
    except Error as e:
        print(f"Failed to delete history item with id {item_id}: {e}")
    finally:
        if connection and connection.is_connected():
            connection.close()
    return success
