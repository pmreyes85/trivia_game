import React from 'react';
import { Link } from 'react-router-dom';
import { categories, questions, getQuestionPoints, formatPoints } from '../data/triviaData';
import CategoryIcon from '../components/CategoryIcon';
import './AnswerKeyPage.css';

// Every question and answer on one scrolling page, for the game master to open
// on their own phone or laptop while the game is shown on the TV.
function AnswerKeyPage() {
  const jumpTo = (categoryId) =>
    document.getElementById(`answers-${categoryId}`).scrollIntoView({ behavior: 'smooth' });

  const toTop = () => document.querySelector('.answer-key').scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <div className="answer-key">
      <header className="ak-header">
        <div className="ak-title-row">
          <h1 className="ak-title">Answer Key</h1>
          <Link to="/trivia/settings" className="ak-back">← Settings</Link>
        </div>
        <nav className="ak-jump" aria-label="Jump to a category">
          {categories.map((c) => (
            <button key={c.id} style={{ '--c': c.color }} onClick={() => jumpTo(c.id)}>
              <CategoryIcon category={c} /> {c.name}
            </button>
          ))}
        </nav>
      </header>

      <main className="ak-body">
        {categories.map((c) => (
          <section key={c.id} id={`answers-${c.id}`} className="ak-category" style={{ '--c': c.color }}>
            <h2><CategoryIcon category={c} /> {c.name}</h2>
            <ol>
              {(questions[c.id] || []).map((q) => (
                <li key={q.id}>
                  <span className="ak-number">{q.id}</span>
                  <div>
                    <p className="ak-question">{q.question}</p>
                    <p className="ak-answer">{q.answer}</p>
                  </div>
                  <span className="ak-points">{formatPoints(getQuestionPoints(q))}</span>
                </li>
              ))}
            </ol>
          </section>
        ))}
      </main>

      <button className="ak-top" onClick={toTop} aria-label="Back to top">↑</button>
    </div>
  );
}

export default AnswerKeyPage;
