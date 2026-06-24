import React, { useState, useEffect } from "react";

const API_BASE_URL = "http://127.0.0.1:5000";

/* -------------------------------------------------------------
   INLINE SVG ICON COMPONENTS
   Self-contained, fast-loading, custom SVG shapes
   ------------------------------------------------------------- */

const BrainIcon = ({ size = 32, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v15a2.5 2.5 0 0 1-4.96-.44 2.5 2.5 0 0 1 0-3.12 3 3 0 0 1 0-4.88 2.5 2.5 0 0 1 0-3.12A2.5 2.5 0 0 1 9.5 2Z" />
    <path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v15a2.5 2.5 0 0 0 4.96-.44 2.5 2.5 0 0 0 0-3.12 3 3 0 0 0 0-4.88 2.5 2.5 0 0 0 0-3.12A2.5 2.5 0 0 0 14.5 2Z" />
  </svg>
);

const SmileIcon = ({ size = 16, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M8 14s1.5 2 4 2 4-2 4-2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

const SadIcon = ({ size = 16, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <path d="M16 16s-1.5-2-4-2-4 2-4 2" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

const NeutralIcon = ({ size = 16, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <circle cx="12" cy="12" r="10" />
    <line x1="8" y1="15" x2="16" y2="15" />
    <line x1="9" y1="9" x2="9.01" y2="9" />
    <line x1="15" y1="9" x2="15.01" y2="9" />
  </svg>
);

const RocketIcon = ({ size = 16, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4.5 16.5c-1.5 1.25-2.5 3.5-2.5 3.5s2.25-1 3.5-2.5" />
    <path d="M12 2C6.5 2 2 6.5 2 12c0 2 1 3.5 2.5 4.5L12 9l7.5 7.5c1.5-1 2.5-2.5 2.5-4.5 0-5.5-4.5-10-10-10Z" />
    <path d="M9 15c.5.5 1.5.5 2 0l7-7" />
  </svg>
);

const WarningIcon = ({ size = 20, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
    <line x1="12" y1="9" x2="12" y2="13" />
    <line x1="12" y1="17" x2="12.01" y2="17" />
  </svg>
);

const KeyIcon = ({ size = 14, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="m21 2-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0 1.5 1.5M15.5 7.5 14 6" />
  </svg>
);

const TrashIcon = ({ size = 14, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const FolderIcon = ({ size = 48, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 19.5v-15a2.5 2.5 0 0 1 2.5-2.5H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z" />
    <path d="M6 6h10" />
    <path d="M6 10h10" />
  </svg>
);

const WordIcon = ({ size = 12, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
    <polyline points="14 2 14 8 20 8" />
    <line x1="16" y1="13" x2="8" y2="13" />
    <line x1="16" y1="17" x2="8" y2="17" />
    <polyline points="10 9 9 9 8 9" />
  </svg>
);

const CharIcon = ({ size = 12, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M4 7V4h16v3M9 20h6M12 4v16" />
  </svg>
);

const CloseIcon = ({ size = 14, className = "icon-svg" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

function App() {
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState([]);
  const [activeHistoryItem, setActiveHistoryItem] = useState(null);

  // Quick-test templates to make it easy for users to try out the app
  const sampleTexts = [
    {
      label: "Positive",
      sentiment: "positive",
      text: "I absolutely love this new text analyzer! It is incredibly fast, easy to use, and the user interface looks fantastic. Highly recommended for everyone!",
    },
    {
      label: "Negative",
      sentiment: "negative",
      text: "This is terrible. The system crashed twice, it is extremely slow, and the results are completely inaccurate. I am very disappointed with this product.",
    },
    {
      label: "Neutral",
      sentiment: "neutral",
      text: "The package was delivered on Tuesday afternoon. It contained a blue folder, two black pens, and a standard notepad. The contents were placed on the desk.",
    },
  ];

  // Fetch history items on mount
  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    try {
      setError(null);
      const response = await fetch(`${API_BASE_URL}/history`);
      if (!response.ok) {
        throw new Error("Failed to fetch history from server.");
      }
      const data = await response.json();
      setHistory(data);
    } catch (err) {
      console.error(err);
      setError("Could not connect to the backend server. Please check if Flask is running.");
    }
  };

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    if (!text.trim()) return;

    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_BASE_URL}/analyze`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ text }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || "Failed to analyze text.");
      }

      const data = await response.json();
      setResult(data);
      // Refresh the history log automatically
      fetchHistory();
    } catch (err) {
      console.error(err);
      setError(err.message || "Failed to connect to backend.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, e) => {
    // Prevent event bubbling if clicking a row item
    if (e) e.stopPropagation();
    
    if (!window.confirm("Are you sure you want to delete this history record?")) {
      return;
    }

    try {
      setError(null);
      const response = await fetch(`${API_BASE_URL}/history/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete history item.");
      }

      // If the currently viewed details card is the deleted one, hide it
      if (activeHistoryItem && activeHistoryItem.id === id) {
        setActiveHistoryItem(null);
      }
      
      // Update state
      setHistory(history.filter((item) => item.id !== id));
    } catch (err) {
      console.error(err);
      setError("Failed to delete the item. Please try again.");
    }
  };

  // Helper function to get color coding class names based on sentiment
  const getSentimentClass = (sentiment) => {
    switch (sentiment?.toLowerCase()) {
      case "positive":
        return "sentiment-positive";
      case "negative":
        return "sentiment-negative";
      default:
        return "sentiment-neutral";
    }
  };

  // Dynamically get the corresponding sentiment SVG icon
  const getSentimentIcon = (sentiment, size = 16) => {
    switch (sentiment?.toLowerCase()) {
      case "positive":
        return <SmileIcon size={size} />;
      case "negative":
        return <SadIcon size={size} />;
      default:
        return <NeutralIcon size={size} />;
    }
  };

  return (
    <div className="app-container">
      {/* Dynamic Ambient Background Elements */}
      <div className="bg-glow bg-glow-1"></div>
      <div className="bg-glow bg-glow-2"></div>

      <header className="app-header">
        <div className="logo-container">
          <span className="logo-icon">
            <BrainIcon size={36} />
          </span>
          <h1>AI-Powered <span className="gradient-text">Text Analyzer</span></h1>
        </div>
        <p className="subtitle">
          Instantly evaluate sentiment polarity, count parameters, and extract keywords using NLP.
        </p>
      </header>

      {error && (
        <div className="alert alert-error">
          <div className="alert-icon">
            <WarningIcon size={24} />
          </div>
          <div className="alert-content">
            <strong>Server Error:</strong> {error}
            <span className="alert-sub">Make sure backend runs on port 5000 and MySQL is active.</span>
          </div>
        </div>
      )}

      <main className="main-content">
        <div className="left-panel">
          {/* Input Section Card */}
          <div className="card input-card">
            <div className="card-header">
              <h2>Enter Text for Analysis</h2>
              <div className="word-char-badge">
                {text.length} chars | {text.trim() ? text.trim().split(/\s+/).length : 0} words
              </div>
            </div>

            <form onSubmit={handleAnalyze}>
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder="Type or paste your content here to extract NLP insights..."
                rows="8"
                maxLength="5000"
                disabled={loading}
              />

              <div className="sample-buttons">
                <span className="sample-label">Try a sample:</span>
                {sampleTexts.map((sample, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className="btn btn-sample"
                    onClick={() => {
                      setText(sample.text);
                      setError(null);
                    }}
                  >
                    {getSentimentIcon(sample.sentiment, 14)}
                    <span>{sample.label}</span>
                  </button>
                ))}
              </div>

              <div className="action-row">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setText("");
                    setResult(null);
                  }}
                  disabled={loading || !text}
                >
                  Clear Text
                </button>
                <button
                  type="submit"
                  className={`btn btn-primary ${loading ? "btn-loading" : ""}`}
                  disabled={loading || !text.trim()}
                >
                  <span>{loading ? "Analyzing..." : "Analyze Text"}</span>
                  {!loading && <RocketIcon size={16} className="btn-icon-right" />}
                </button>
              </div>
            </form>
          </div>

          {/* Results Section Card */}
          {result && (
            <div className="card result-card animated-fade-in">
              <div className="card-header">
                <h2>Analysis Results</h2>
                <div className={`sentiment-badge ${getSentimentClass(result.sentiment)}`}>
                  {getSentimentIcon(result.sentiment, 16)}
                  <span>{result.sentiment}</span>
                </div>
              </div>

              <div className="stats-grid">
                <div className="stat-box">
                  <span className="stat-label">Words</span>
                  <span className="stat-value">{result.word_count}</span>
                </div>
                <div className="stat-box">
                  <span className="stat-label">Characters</span>
                  <span className="stat-value">{result.character_count}</span>
                </div>
                <div className="stat-box">
                  <span className="stat-label">Sentences</span>
                  <span className="stat-value">{result.sentence_count}</span>
                </div>
              </div>

              {result.keywords && result.keywords.length > 0 && (
                <div className="result-keywords">
                  <h3>Extracted Keywords</h3>
                  <div className="tags-container">
                    {result.keywords.map((word, idx) => (
                      <span key={idx} className="tag-chip keyword-chip">
                        <KeyIcon size={12} />
                        <span>{word}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {result.most_frequent_words && result.most_frequent_words.length > 0 && (
                <div className="result-frequent">
                  <h3>Most Frequent Words</h3>
                  <div className="tags-container">
                    {result.most_frequent_words.map((item, idx) => (
                      <span key={idx} className="tag-chip freq-chip">
                        <span>{item.word}</span>
                        <span className="freq-count">{item.count}</span>
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Panel: History Feed */}
        <div className="right-panel">
          <div className="card history-card">
            <div className="card-header">
              <h2>Analysis History</h2>
              <span className="history-count-badge">{history.length} Saved</span>
            </div>

            {history.length === 0 ? (
              <div className="empty-history">
                <div className="empty-icon">
                  <FolderIcon size={44} />
                </div>
                <p>No previous analyses found.</p>
                <span>Analyze text above to save results automatically.</span>
              </div>
            ) : (
              <div className="history-list">
                {history.map((item) => (
                  <div
                    key={item.id}
                    className={`history-item ${activeHistoryItem?.id === item.id ? "active" : ""}`}
                    onClick={() => setActiveHistoryItem(item)}
                  >
                    <div className="history-item-top">
                      <span className={`sentiment-indicator ${getSentimentClass(item.sentiment)}`}>
                        {getSentimentIcon(item.sentiment, 12)}
                        <span>{item.sentiment}</span>
                      </span>
                      <span className="history-time">{item.created_at}</span>
                    </div>
                    
                    <p className="history-text-preview">{item.input_text}</p>
                    
                    <div className="history-item-bottom">
                      <div className="history-stats">
                        <span>
                          <WordIcon size={12} />
                          <span>{item.word_count} words</span>
                        </span>
                        <span>
                          <CharIcon size={12} />
                          <span>{item.character_count} chars</span>
                        </span>
                      </div>
                      <button
                        className="btn-delete"
                        onClick={(e) => handleDelete(item.id, e)}
                        title="Delete Record"
                      >
                        <TrashIcon size={14} />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Active Detail Modal/Card if a history item is selected */}
          {activeHistoryItem && (
            <div className="card active-detail-card animated-slide-up">
              <div className="card-header">
                <h3>Record #{activeHistoryItem.id} Details</h3>
                <button className="btn-close" onClick={() => setActiveHistoryItem(null)}>
                  <CloseIcon size={16} />
                </button>
              </div>
              <div className="detail-body">
                <div className="detail-sentiment-row">
                  <span>Sentiment:</span>
                  <span className={`sentiment-badge ${getSentimentClass(activeHistoryItem.sentiment)}`}>
                    {getSentimentIcon(activeHistoryItem.sentiment, 16)}
                    <span>{activeHistoryItem.sentiment}</span>
                  </span>
                </div>
                
                <div className="detail-stats-row">
                  <div><strong>Words:</strong> {activeHistoryItem.word_count}</div>
                  <div><strong>Chars:</strong> {activeHistoryItem.character_count}</div>
                  <div><strong>Sentences:</strong> {activeHistoryItem.sentence_count}</div>
                </div>

                <div className="detail-text-box">
                  <strong>Analyzed Text:</strong>
                  <p>{activeHistoryItem.input_text}</p>
                </div>

                {activeHistoryItem.keywords && activeHistoryItem.keywords.length > 0 && (
                  <div className="detail-keywords">
                    <strong>Keywords:</strong>
                    <div className="tags-container">
                      {activeHistoryItem.keywords.map((word, idx) => (
                        <span key={idx} className="tag-chip keyword-chip">
                          <KeyIcon size={12} />
                          <span>{word}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                
                <div className="detail-date">
                  Analyzed on: {activeHistoryItem.created_at}
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="main-footer">
        <p>AI-Powered Text Analyzer &copy; {new Date().getFullYear()} - Built with React, Python Flask & MySQL</p>
      </footer>
    </div>
  );
}

export default App;
