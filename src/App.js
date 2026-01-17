import { useState, useEffect } from "react";
import MovieReview from "./MovieReview";
import ReviewsList from "./ReviewsList";
import "./App.css";

function App() {
  const [reviews, setReviews] = useState(() => {
    const savedReviews = localStorage.getItem("movieReviews");
    return savedReviews ? JSON.parse(savedReviews) : [];
  });
  const [currentView, setCurrentView] = useState("home");

  useEffect(() => {
    localStorage.setItem("movieReviews", JSON.stringify(reviews));
  }, [reviews]);

  const addReview = (newReview) => {
    if (newReview.index !== undefined) {
      // Update existing review
      setReviews(
        reviews.map((review, i) =>
          i === newReview.index
            ? {
                title: newReview.title,
                review: newReview.review,
                rating: newReview.rating,
                recommend: newReview.recommend,
              }
            : review
        )
      );
    } else {
      setReviews((prevReviews) => [...prevReviews, newReview]);
    }
  };

  const removeReview = (index) => {
    setReviews(reviews.filter((_, i) => i !== index));
  };

  const clearAllReviews = () => {
    setReviews([]);
  };

  const updateReview = (index, updatedReview) => {
    setReviews(reviews.map((review, i) => (i === index ? updatedReview : review)));
  };

  return (
    <div className="app">
      <h1 style={{ color: "black" }}>Movie Review App</h1>
      {currentView === "home" ? (
        <div>
          <MovieReview
            onAddReview={addReview}
            onClearAll={clearAllReviews}
          />
          {reviews.length > 0 && (
            <div style={{ textAlign: "center", marginTop: "20px" }}>
              <button
                onClick={() => setCurrentView("reviews")}
                style={{
                  padding: "12px 24px",
                  background:
                    "linear-gradient(135deg, #17a2b8 0%, #138496 100%)",
                  color: "white",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "16px",
                  fontWeight: "700",
                  boxShadow: "0 4px 15px rgba(23, 162, 184, 0.4)",
                  transition: "all 0.3s ease",
                  textTransform: "uppercase",
                  letterSpacing: "1px",
                }}
                onMouseEnter={(e) => {
                  e.target.style.background =
                    "linear-gradient(135deg, #138496 0%, #117a8b 100%)";
                  e.target.style.boxShadow = "0 6px 20px rgba(23, 162, 184, 0.6)";
                  e.target.style.transform = "translateY(-2px)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.background =
                    "linear-gradient(135deg, #17a2b8 0%, #138496 100%)";
                  e.target.style.boxShadow = "0 4px 15px rgba(23, 162, 184, 0.4)";
                  e.target.style.transform = "translateY(0)";
                }}
              >
                View All Reviews
              </button>
            </div>
          )}
        </div>
      ) : (
        <ReviewsList
          reviews={reviews}
          onBack={() => setCurrentView("home")}
          onUpdateReview={updateReview}
          onRemoveReview={removeReview}
        />
      )}
    </div>
  );
}

export default App;