import React, { useState, useRef, useEffect } from "react";

function ReviewsList({ reviews, onBack, onUpdateReview, onRemoveReview }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");
  const [editingReview, setEditingReview] = useState("");
  const [editingRating, setEditingRating] = useState("");
  const [editingRecommend, setEditingRecommend] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleMenu = (index) => {
    setOpenMenu(openMenu === index ? null : index);
  };

  const startEdit = (index) => {
    const item = reviews[index];
    setEditingIndex(index);
    setEditingTitle(item.title);
    setEditingReview(item.review);
    setEditingRating(String(item.rating));
    setEditingRecommend(item.recommend);
    setOpenMenu(null);
  };

  const saveEdit = () => {
    const updatedReview = {
      title: editingTitle,
      review: editingReview,
      rating: parseInt(editingRating),
      recommend: editingRecommend,
    };
    onUpdateReview(editingIndex, updatedReview);
    setEditingIndex(null);
  };

  const cancelEdit = () => {
    setEditingIndex(null);
  };

  return (
    <div>
      <button
        onClick={onBack}
        style={{
          padding: "10px 20px",
          background: "linear-gradient(135deg, #6c757d 0%, #495057 100%)",
          color: "white",
          border: "none",
          borderRadius: "8px",
          cursor: "pointer",
          fontSize: "16px",
          fontWeight: "600",
          boxShadow: "0 4px 15px rgba(108, 117, 125, 0.4)",
          transition: "all 0.3s ease",
          marginBottom: "20px",
        }}
        onMouseEnter={(e) => {
          e.target.style.background = "linear-gradient(135deg, #495057 0%, #343a40 100%)";
          e.target.style.boxShadow = "0 6px 20px rgba(108, 117, 125, 0.6)";
          e.target.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={(e) => {
          e.target.style.background = "linear-gradient(135deg, #6c757d 0%, #495057 100%)";
          e.target.style.boxShadow = "0 4px 15px rgba(108, 117, 125, 0.4)";
          e.target.style.transform = "translateY(0)";
        }}
      >
        Back to Home
      </button>
      <h2
        style={{
          textAlign: "center",
          color: "#333",
          fontSize: "24px",
          fontWeight: "bold",
          marginBottom: "20px",
        }}
      >
        All Reviews
      </h2>
      {reviews.length === 0 ? (
        <p style={{ textAlign: "center", color: "#666" }}>No reviews yet.</p>
      ) : (
        reviews.map((item, index) => (
          <div
            key={index}
            style={{
              background: "#f9f9f9",
              padding: "16px",
              borderRadius: "6px",
              marginBottom: "16px",
              boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
              border: "1px solid #ddd",
              position: "relative",
            }}
          >
            {editingIndex === index ? (
              <div>
                <label>Title</label>
                <input
                  type="text"
                  value={editingTitle}
                  onChange={(e) => setEditingTitle(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px",
                    marginTop: "4px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                  }}
                />
                <label>Review</label>
                <textarea
                  value={editingReview}
                  onChange={(e) => setEditingReview(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px",
                    marginTop: "4px",
                    border: "1px solid #ccc",
                    borderRadius: "4px",
                    height: "60px",
                    resize: "none",
                  }}
                />
                <label>Rating</label>
                <div style={{ display: "flex", justifyContent: "center", marginTop: "8px" }}>
                  {[1, 2, 3, 4, 5].map((num) => (
                    <label key={num} style={{ marginRight: "8px" }}>
                      <input
                        type="radio"
                        name={`rating-${index}`}
                        value={num}
                        checked={editingRating === String(num)}
                        onChange={(e) => setEditingRating(e.target.value)}
                      />
                      {num}
                    </label>
                  ))}
                </div>
                <label style={{ display: "flex", alignItems: "center", marginTop: "8px" }}>
                  <input
                    type="checkbox"
                    checked={editingRecommend}
                    onChange={(e) => setEditingRecommend(e.target.checked)}
                    style={{ marginRight: "8px" }}
                  />
                  Recommend Movie
                </label>
                <div style={{ textAlign: "center", marginTop: "10px" }}>
                  <button
                    onClick={saveEdit}
                    style={{
                      padding: "8px 16px",
                      background: "#28a745",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                      marginRight: "8px",
                    }}
                  >
                    Save
                  </button>
                  <button
                    onClick={cancelEdit}
                    style={{
                      padding: "8px 16px",
                      background: "#6c757d",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div style={{ position: "absolute", top: "10px", right: "10px" }} ref={menuRef}>
                  <button
                    onClick={() => toggleMenu(index)}
                    style={{
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      fontSize: "18px",
                      color: "#666",
                      padding: "5px",
                    }}
                  >
                    &#8230;
                  </button>
                  {openMenu === index && (
                    <div
                      style={{
                        position: "absolute",
                        top: "30px",
                        right: "0",
                        background: "#fff",
                        border: "1px solid #ddd",
                        borderRadius: "4px",
                        boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
                        zIndex: 10,
                        minWidth: "100px",
                      }}
                    >
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          startEdit(index);
                        }}
                        style={{
                          display: "block",
                          width: "100%",
                          padding: "8px 12px",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          textAlign: "left",
                          color: "#28a745",
                        }}
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onRemoveReview(index);
                          setOpenMenu(null);
                        }}
                        style={{
                          display: "block",
                          width: "100%",
                          padding: "8px 12px",
                          background: "none",
                          border: "none",
                          cursor: "pointer",
                          textAlign: "left",
                          color: "#dc3545",
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  )}
                </div>
                <p
                  style={{
                    margin: "6px 0",
                    fontSize: "16px",
                    fontWeight: "bold",
                    color: "#333",
                  }}
                >
                  <strong>Title:</strong> {item.title}
                </p>
                <p
                  style={{
                    margin: "6px 0",
                    fontSize: "15px",
                    color: "#555",
                  }}
                >
                  <strong>Review:</strong> {item.review}
                </p>
                <p
                  style={{
                    margin: "6px 0",
                    fontSize: "15px",
                    color: "#007bff",
                    fontWeight: "600",
                  }}
                >
                  <strong>Rating:</strong>{" "}
                  {"★".repeat(item.rating) + "☆".repeat(5 - item.rating)}
                </p>
                <p
                  style={{
                    margin: "6px 0",
                    fontSize: "15px",
                    color: item.recommend ? "#28a745" : "#dc3545",
                    fontWeight: "600",
                  }}
                >
                  <strong>Recommended:</strong> {item.recommend ? "Yes" : "No"}
                </p>
              </div>
            )}
          </div>
        ))
      )}
    </div>
  );
}

export default ReviewsList;
