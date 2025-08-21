import React from "react";
import "./Loading.css"; // We'll add custom CSS

export default function LoadingPage() {
  return (
    <div className="loading-page">
      <div className="loading-container">
        <div className="spinner"></div>
        <h2>Fetching your todos...</h2>
        <p>Hang tight! Good things take a moment 😉</p>
      </div>
    </div>
  );
}
