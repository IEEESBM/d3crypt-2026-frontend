import React from "react";
import "./rules.css";

export default function Rules() {
  return (
    <div className="rules-page">
      <div className="rules-overlay" />

      <div className="rules-content">
        <section className="rules-layout">
          <header className="rules-header">
            <p className="rules-kicker">HOW TO PLAY</p>
            <h1 className="rules-title">RULES</h1>
            <p className="rules-subtitle">
              Decode, deduce, and race the clock through 40 mind-bending questions.
            </p>
          </header>

          <div className="rules-grid">
            <article className="rule-card">
              <span className="rule-number">01</span>
              <h2 className="rule-card-title">THE HUNT</h2>
              <p className="rule-card-body">
                THE CONTEST TESTS YOUR RESOLUTION TO HUNT DOWN CLUES AND ASCERTAIN THE
                BEST SOLUTION. CHANNEL YOUR INNER SHERLOCK HOLMES AND PLACE YOUR BEST
                GUESS BY CONNECTING THE DOTS BETWEEN THE VISUAL AIDS PROVIDED.
              </p>
            </article>

            <article className="rule-card">
              <span className="rule-number">02</span>
              <h2 className="rule-card-title">THE CLOCK</h2>
              <p className="rule-card-body">
                STARTING ON 19TH JANUARY 2025, AT 2:30 PM, YOU HAVE 3 HOURS TO ANSWER
                AS MANY QUESTIONS AS YOU CAN OUT OF THE TOTAL 40. YOUR PROGRESS WILL
                BE AUTO-SUBMITTED AT THE END OF THE QUIZ.
              </p>
            </article>

            <article className="rule-card special-card">
              <span className="rule-number">03</span>
              <h2 className="rule-card-title">THE VERDICT</h2>
              <p className="rule-card-body">
                IN CASE OF A SCORING DISPUTE, THE ADMIN&apos;S DECISION IS FINAL AND
                ABSOLUTE.
              </p>
            </article>
          </div>
        </section>
      </div>
    </div>
  );
}