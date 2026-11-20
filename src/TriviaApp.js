import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import CategoriesPage from './pages/CategoriesPage';
import QuestionPage from './pages/QuestionPage';
import SettingsPage from './pages/SettingsPage';
import { getTeamName, getTeamScore, setTeamScore } from './utils/storage';
import './App.css';

function AnimatedRoutes({ onDataChange, onScoreChange, teamNames }) {
  const location = useLocation();
  return (
    // Settings opens without the fade-in
    <div
      className={`page-transition ${location.pathname === '/trivia/settings' ? 'no-anim' : ''}`}
      key={location.pathname}
    >
      <Routes location={location}>
        <Route path="/" element={<CategoriesPage />} />
        <Route path="/category/:categoryId" element={<Navigate to="/trivia" replace />} />
        <Route
          path="/category/:categoryId/question/:questionId"
          element={<QuestionPage teamNames={teamNames} onScoreChange={onScoreChange} />}
        />
        <Route path="/settings" element={<SettingsPage onDataChange={onDataChange} />} />
        <Route path="*" element={<Navigate to="/trivia" replace />} />
      </Routes>
    </div>
  );
}

function TriviaApp() {
  // Read saved names and scores up front, so the scoreboard doesn't
  // "change" (and flash) right after the page loads
  const [team1Name, setTeam1Name] = useState(() => getTeamName(1));
  const [team2Name, setTeam2Name] = useState(() => getTeamName(2));
  const [team1Score, setTeam1Score] = useState(() => getTeamScore(1));
  const [team2Score, setTeam2Score] = useState(() => getTeamScore(2));

  const loadScores = () => {
    setTeam1Name(getTeamName(1));
    setTeam2Name(getTeamName(2));
    setTeam1Score(getTeamScore(1));
    setTeam2Score(getTeamScore(2));
  };

  // delta is +1 or -1; scores never go below 0
  const handleScoreChange = (teamNumber, delta) => {
    const setter = teamNumber === 1 ? setTeam1Score : setTeam2Score;
    setter((prev) => {
      const next = Math.max(0, prev + delta);
      setTeamScore(teamNumber, next);
      return next;
    });
  };

  const handleDataChange = () => {
    // Reload names and scores from localStorage when Settings change them
    loadScores();
  };

  return (
    <>
      <Navbar
        team1Name={team1Name}
        team2Name={team2Name}
        team1Score={team1Score}
        team2Score={team2Score}
        onScoreChange={handleScoreChange}
      />
      <main className="main-content">
        <AnimatedRoutes
          onDataChange={handleDataChange}
          onScoreChange={handleScoreChange}
          teamNames={{ 1: team1Name, 2: team2Name }}
        />
      </main>
    </>
  );
}

export default TriviaApp;
