import { useState, useEffect } from "react";
import "./App.css";

function App() {

  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(false);

  // Load liked quotes directly from localStorage
  const [likedQuotes, setLikedQuotes] = useState(() => {
    const saved = localStorage.getItem("likedQuotes");
    return saved ? JSON.parse(saved) : [];
  });

  // Fetch first quote when app loads
  useEffect(() => {
    fetchQuote();
  }, []);

  // Save liked quotes whenever they change
  useEffect(() => {
    localStorage.setItem("likedQuotes", JSON.stringify(likedQuotes));
  }, [likedQuotes]);

  const fetchQuote = async () => {

    setLoading(true);

    try {

      const res = await fetch("https://dummyjson.com/quotes/random");
      const data = await res.json();

      setQuote(data.quote);
      setAuthor(data.author);

    } catch {

      setQuote("Failed to load quote");
      setAuthor("");

    }

    setLoading(false);
  };

  const toggleLike = () => {

    const exists = likedQuotes.find(q => q.text === quote);

    if (exists) {

      setLikedQuotes(
        likedQuotes.filter(q => q.text !== quote)
      );

    } else {

      setLikedQuotes([
        ...likedQuotes,
        { text: quote, author }
      ]);

    }

  };

  const isLiked = likedQuotes.some(q => q.text === quote);

  return (

    <div className="app">

      <h1 className="title">🌞 Daily Motivation Dashboard</h1>

      {/* Quote Card */}

      <div className="quote-card">

        {loading ? (
          <p className="loading">Loading quote...</p>
        ) : (
          <>
            <p className="quote-text">"{quote}"</p>
            <p className="author-text">— {author}</p>
          </>
        )}

        <div className="buttons">

          <button onClick={fetchQuote} disabled={loading}>
            New Quote
          </button>

          <button onClick={toggleLike} disabled={loading}>
            {isLiked ? "Unlike ❤️" : "Like ❤️"}
          </button>

        </div>

      </div>

      {/* Liked Quotes Section */}

      <div className="liked-section">

        <h2>❤️ Liked Quotes ({likedQuotes.length})</h2>

        {likedQuotes.length === 0 ? (
          <p>No liked quotes yet</p>
        ) : (
          <ul>
            {likedQuotes.map((q, index) => (
              <li key={index}>
                "{q.text}" — {q.author}
              </li>
            ))}
          </ul>
        )}

      </div>

    </div>

  );
}

export default App;