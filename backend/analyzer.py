import re
from collections import Counter
from textblob import TextBlob

# A comprehensive list of standard English stopwords to filter out for keyword extraction
STOPWORDS = {
    "i", "me", "my", "myself", "we", "our", "ours", "ourselves", "you", "your", "yours", 
    "yourself", "yourselves", "he", "him", "his", "himself", "she", "her", "hers", 
    "herself", "it", "its", "itself", "they", "them", "their", "theirs", "themselves", 
    "what", "which", "who", "whom", "this", "that", "these", "those", "am", "is", "are", 
    "was", "were", "be", "been", "being", "have", "has", "had", "having", "do", "does", 
    "did", "doing", "a", "an", "the", "and", "but", "if", "or", "because", "as", "until", 
    "while", "of", "at", "by", "for", "with", "about", "against", "between", "into", 
    "through", "during", "before", "after", "above", "below", "to", "from", "up", "down", 
    "in", "out", "on", "off", "over", "under", "again", "further", "then", "once", "here", 
    "there", "when", "where", "why", "how", "all", "any", "both", "each", "few", "more", 
    "most", "other", "some", "such", "no", "nor", "not", "only", "own", "same", "so", 
    "than", "too", "very", "s", "t", "can", "will", "just", "don", "should", "now",
    "co", "http", "https", "would", "could", "should", "us"
}

def analyze_text(text):
    """
    Analyzes the input text and returns a dictionary with metrics:
    - sentiment: Positive, Negative, or Neutral
    - word_count: Number of words
    - character_count: Number of characters
    - sentence_count: Number of sentences
    - most_frequent_words: Top 5 frequent words and their occurrences
    - keywords: Top 5 extracted keywords
    """
    if not text or not text.strip():
        return {
            "sentiment": "Neutral",
            "word_count": 0,
            "character_count": 0,
            "sentence_count": 0,
            "most_frequent_words": [],
            "keywords": []
        }

    # 1. Character Count (including spaces and punctuation)
    char_count = len(text)

    # 2. Word Extraction & Count
    # Use regular expression to find all words (alphanumeric sequences)
    words = re.findall(r'\b\w+\b', text.lower())
    word_count = len(words)

    # 3. Sentence Count
    # Split text by sentence-ending punctuation (. ! ?)
    # We clean empty splits to count sentences accurately.
    sentences = [s for s in re.split(r'[.!?]+', text) if s.strip()]
    sentence_count = len(sentences) if sentences else 1

    # 4. Sentiment Analysis using TextBlob
    try:
        blob = TextBlob(text)
        polarity = blob.sentiment.polarity
        # Map polarity (-1.0 to 1.0) to labels
        if polarity > 0.05:
            sentiment = "Positive"
        elif polarity < -0.05:
            sentiment = "Negative"
        else:
            sentiment = "Neutral"
    except Exception as e:
        print(f"Error performing TextBlob sentiment analysis: {e}. Falling back to Neutral.")
        sentiment = "Neutral"

    # 5. Word Frequency & Keywords Extraction
    # Filter out stopwords and numeric/short words
    meaningful_words = [w for w in words if w not in STOPWORDS and len(w) > 2]
    
    word_counts = Counter(meaningful_words)
    
    # Get top 5 most frequent words as tuple pairs (word, count)
    most_frequent = word_counts.most_common(5)
    
    # Get top 5 keywords (just the words list)
    keywords = [word for word, count in most_frequent]

    # Convert most_frequent to a beginner-friendly list of dicts for React frontend consumption
    freq_words_list = [{"word": word, "count": count} for word, count in most_frequent]

    return {
        "sentiment": sentiment,
        "word_count": word_count,
        "character_count": char_count,
        "sentence_count": sentence_count,
        "most_frequent_words": freq_words_list,
        "keywords": keywords
    }
