import React from 'react';

const Rules = () => {
  return (
    <div className="container">
      <h2 className="section-title text-end pe-5">RULES</h2>
      
      <div className="row g-5">
        <div className="col-md-4">
          <div className="glass-card h-100">
            <p className="fw-bold">THE CONTEST TESTS YOUR RESOLUTION TO HUNT DOWN CLUES AND ASCERTAIN THE BEST SOLUTION. CHANNEL YOUR INNER SHERLOCK HOLMES.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-card h-100">
            <p className="fw-bold">STARTING ON 19TH JANUARY 2026, AT 2:30 PM, YOU HAVE 3 HOURS TO ANSWER AS MANY QUESTIONS AS YOU CAN OUT OF THE TOTAL 40.</p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="glass-card h-100">
            <p className="fw-bold">IN CASE OF A SCORING DISPUTE, THE ADMIN'S DECISION IS FINAL AND ABSOLUTE.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Rules;