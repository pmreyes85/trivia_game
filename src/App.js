import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import MenuPage from './pages/MenuPage';
import TriviaApp from './TriviaApp';
import BoardGamePage from './pages/BoardGamePage';
import AnswerKeyPage from './pages/AnswerKeyPage';
import './App.css';

// The app is served under the "homepage" path (e.g. /trivia_game) locally and on
// GitHub Pages. Use it as the router base so the base URL opens the main menu.
// Fall back to "/" when the page was opened without that prefix.
const PUBLIC_PATH = process.env.PUBLIC_URL || '';
const ROUTER_BASENAME =
  PUBLIC_PATH && window.location.pathname.startsWith(PUBLIC_PATH) ? PUBLIC_PATH : '/';

// Each game has its own address, so people can go straight to one:
//   /          main menu
//   /trivia    trivia game (categories, questions, settings)
//   /trivia/answers  answer key for the game master (no navbar)
//   /board     board game (Planet Hopper)
function App() {
  return (
    <Router basename={ROUTER_BASENAME}>
      <div className="app">
        <Routes>
          <Route path="/" element={<MenuPage />} />
          <Route path="/trivia/answers" element={<AnswerKeyPage />} />
          <Route path="/trivia/*" element={<TriviaApp />} />
          <Route path="/board" element={<BoardGamePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
