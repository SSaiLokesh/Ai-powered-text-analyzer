from flask import Flask, request, jsonify
from flask_cors import CORS
from analyzer import analyze_text
import db

# Initialize the Flask application
app = Flask(__name__)

# Enable Cross-Origin Resource Sharing (CORS) so the React frontend can make API calls
CORS(app)

# Initialize the database on application startup
# Wrap in a try-except to ensure the Flask app can still run even if MySQL is temporarily offline
try:
    print("Initializing database...")
    db.init_db()
except Exception as e:
    print(f"Warning: Database initialization failed: {e}")
    print("Please make sure MySQL is running and configure credentials in db.py.")

@app.route("/analyze", methods=["POST"])
def analyze():
    """
    Endpoint: POST /analyze
    Payload: JSON with a 'text' key.
    Description: Performs NLP analysis on the text, saves the result in the database, 
                 and returns the analysis details.
    """
    data = request.get_json()
    
    if not data or "text" not in data:
        return jsonify({"error": "Invalid request, 'text' key is required."}), 400
        
    text = data["text"]
    
    if not text.strip():
        return jsonify({"error": "Text cannot be empty."}), 400

    # 1. Perform NLP analysis
    analysis_results = analyze_text(text)
    
    # 2. Save results to the MySQL database
    new_id = db.save_analysis(
        input_text=text,
        sentiment=analysis_results["sentiment"],
        word_count=analysis_results["word_count"],
        character_count=analysis_results["character_count"],
        sentence_count=analysis_results["sentence_count"],
        keywords=analysis_results["keywords"]
    )
    
    # Add the generated ID to the results
    analysis_results["id"] = new_id
    analysis_results["input_text"] = text

    return jsonify(analysis_results), 200

@app.route("/history", methods=["GET"])
def get_history():
    """
    Endpoint: GET /history
    Description: Fetches and returns all analysis history stored in the database.
    """
    try:
        history = db.get_all_history()
        return jsonify(history), 200
    except Exception as e:
        return jsonify({"error": f"Failed to retrieve history: {str(e)}"}), 500

@app.route("/history/<int:item_id>", methods=["DELETE"])
def delete_history(item_id):
    """
    Endpoint: DELETE /history/<id>
    Description: Deletes a specific history item from the database.
    """
    try:
        success = db.delete_history_item(item_id)
        if success:
            return jsonify({"success": True, "message": f"History item {item_id} deleted successfully."}), 200
        else:
            return jsonify({"error": f"History item with id {item_id} not found."}), 404
    except Exception as e:
        return jsonify({"error": f"Failed to delete history item: {str(e)}"}), 500

# Error Handler for generic server issues
@app.errorhandler(500)
def server_error(e):
    return jsonify({"error": "An unexpected server error occurred."}), 500

# Run the server
if __name__ == "__main__":
    # Runs the app locally on http://127.0.0.1:5000/
    # Debug mode is enabled for development ease
    app.run(host="127.0.0.1", port=5000, debug=True)
