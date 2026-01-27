import React from 'react';

const About = () => {
  return (
    <div className="container">
      <h2 className="section-title text-start ps-5">About Us</h2>
      
      <div className="row g-5 align-items-center">
        <div className="col-md-4">
          <div className="glass-card h-100 d-flex align-items-center">
            <p className="fw-bold text-center">D3CRYPT IS AN ANNUAL ONLINE CRYPTIC HUNT ORGANIZED BY THE IEEE STUDENT BRANCH MANIPAL.</p>
          </div>
        </div>
        
        {/* Center Logo Card */}
        <div className="col-md-4 text-center">
           {/* Replace this div with your actual Logo Image tag */}
           <div className="glass-card">
             <h3>IEEE LOGO HERE</h3>
           </div>
        </div>

        <div className="col-md-4">
          <div className="glass-card h-100 d-flex align-items-center">
            <p className="fw-bold text-center">IT ALSO PROVIDES A PLATFORM FOR THE PARTICIPANTS TO TEST THEIR PROBLEM-SOLVING SKILLS THROUGH A SERIES OF CLEVER PUZZLES.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;