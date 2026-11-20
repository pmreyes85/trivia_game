import React from 'react';
import { Link } from 'react-router-dom';
import './MenuPage.css';

// Home page: pick which game to play. Each card links to the game's own URL.
function MenuPage() {
  return (
    <main className="menu-page">
      <h1 className="menu-title">Party Games</h1>
      <p className="menu-subtitle">Choose a game to play</p>
      <div className="menu-cards">
        <Link to="/trivia" className="menu-card menu-card-trivia">
          <span className="menu-card-icon" aria-hidden="true">❓</span>
          <span className="menu-card-name">Trivia Game</span>
          <span className="menu-card-desc">Pick a category, answer questions and score points for your team.</span>
        </Link>
        <Link to="/board" className="menu-card menu-card-board">
          <span className="menu-card-icon" aria-hidden="true">🪐</span>
          <span className="menu-card-name">Board Game</span>
          <span className="menu-card-desc">Race your team across the planets to the finish flag.</span>
        </Link>
      </div>
    </main>
  );
}

export default MenuPage;
