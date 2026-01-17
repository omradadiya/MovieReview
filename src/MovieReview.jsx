import React, { useState } from "react";

function MovieReview({ onAddReview, onClearAll }) {
  const [title, setTitle] = useState("");
  const [review, setReview] = useState("");
  const [rating, setRating] = useState("");
  const [recommend, setRecommend] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    // Validation
    if (title === "") {
      setError("Movie title is required");
      return;
    }
    if (review === "" || review.length < 10) {
      setError("Review must be at least 10 characters");
      return;
    }
    if (rating === "") {
      setError("Please select a rating");
      return;
    }

    setError("");

    const newReview = {
      title,
      review,
      rating: parseInt(rating),
      recommend,
    };

    onAddReview(newReview);

    // Clear form
    setTitle("");
    setReview("");
    setRating("");
    setRecommend(false);
  };

  return (
    <div>
      <div
        className="form-card"
        style={{
          background: "#fff",
          padding: "32px",
          borderRadius: "8px",
          marginBottom: "24px",
          boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
          border: "1px solid #ddd",
          color: "#222",
        }}
      >
        <form onSubmit={handleSubmit}>
          <label style={{ marginTop: "12px" }}>Movie Title</label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              fontSize: "15px",
              background: "#fafafa",
              color: "#222",
            }}
          />

          <label style={{ marginTop: "12px" }}>Review</label>
          <textarea
            value={review}
            onChange={(e) => setReview(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginTop: "6px",
              border: "1px solid #ccc",
              borderRadius: "4px",
              fontSize: "15px",
              height: "80px",
              resize: "none",
              background: "#fafafa",
              color: "#222",
            }}
          />

          <label style={{ marginTop: "12px" }}>Rating</label>
          <div
            className="rating"
            style={{
              display: "flex",
              justifyContent: "center",
              marginTop: "10px",
            }}
          >
            {[1, 2, 3, 4, 5].map((num) => (
              <label key={num} style={{ marginRight: "10px", color: "#333" }}>
                <input
                  type="radio"
                  name="rating"
                  value={num}
                  checked={rating === String(num)}
                  onChange={(e) => setRating(e.target.value)}
                />
                {num}
              </label>
            ))}
          </div>

          <label
            className="checkbox"
            style={{
              marginTop: "12px",
              display: "flex",
              alignItems: "center",
            }}
          >
            <input
              type="checkbox"
              checked={recommend}
              onChange={(e) => setRecommend(e.target.checked)}
              style={{ marginRight: "8px" }}
            />
            Recommend Movie
          </label>

          {error && (
            <p
              className="error"
              style={{
                color: "#dc3545",
                marginTop: "10px",
                fontWeight: "500",
              }}
            >
              {error}
            </p>
          )}

          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginTop: "15px",
            }}
          >
            <button
              type="submit"
              style={{
                padding: "12px 24px",
                background: "linear-gradient(135deg, #007bff 0%, #0056b3 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "16px",
                fontWeight: "700",
                boxShadow: "0 4px 15px rgba(0, 123, 255, 0.4)",
                transition: "all 0.3s ease",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "linear-gradient(135deg, #0056b3 0%, #004085 100%)";
                e.target.style.boxShadow = "0 6px 20px rgba(0, 123, 255, 0.6)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "linear-gradient(135deg, #007bff 0%, #0056b3 100%)";
                e.target.style.boxShadow = "0 4px 15px rgba(0, 123, 255, 0.4)";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Submit Review
            </button>
            <button
              onClick={onClearAll}
              style={{
                padding: "12px 24px",
                background: "linear-gradient(135deg, #dc3545 0%, #c82333 100%)",
                color: "white",
                border: "none",
                borderRadius: "8px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "700",
                boxShadow: "0 4px 15px rgba(220, 53, 69, 0.4)",
                transition: "all 0.3s ease",
                textTransform: "uppercase",
                letterSpacing: "1px",
              }}
              onMouseEnter={(e) => {
                e.target.style.background = "linear-gradient(135deg, #c82333 0%, #a02622 100%)";
                e.target.style.boxShadow = "0 6px 20px rgba(220, 53, 69, 0.6)";
                e.target.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.target.style.background = "linear-gradient(135deg, #dc3545 0%, #c82333 100%)";
                e.target.style.boxShadow = "0 4px 15px rgba(220, 53, 69, 0.4)";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Clear All
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default MovieReview;