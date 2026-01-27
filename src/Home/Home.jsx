import React from 'react';
import Navbar from '../Navbar/Navbar';
import { motion } from 'framer-motion';
import '../index.css'; 

const Home = () => {
  return (
    <div className="app-wrapper">
      <Navbar />

      {/* --- HERO --- */}
      <section id="home" className="container section-wrapper justify-content-center d-flex flex-column">
        <div className="row">
          <div className="col-lg-8">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
              <h1 className="hero-title">D3CRYPT</h1>
              <p className="h4 fw-bold mb-5" style={{ letterSpacing: '8px', color: '#a5b4fc', textTransform: 'uppercase' }}>
                Decode. Guess. Win.
              </p>
            </motion.div>

            <div className="d-flex flex-column gap-3 mb-5" style={{ maxWidth: '650px' }}>
              {[
                "WELCOME TO D3CRYPT, THE ANNUAL ONLINE CRYPTIC HUNT HOSTED BY THE IEEE STUDENT BRANCH MANIPAL.",
                "D3CRYPT OFFERS AN EXCITING PLATFORM FOR STUDENTS TO SHARPEN THEIR WITS.",
                "CASH PRIZES AWAIT THE TOP THREE FINISHERS!"
              ].map((text, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="glass-card p-4"
                  style={{ borderRadius: '16px', background: 'rgba(255,255,255,0.08)' }} // Slightly simpler for pills
                >
                  <p className="m-0 fw-bold small text-uppercase" style={{letterSpacing: '0.5px'}}>{text}</p>
                </motion.div>
              ))}
            </div>

            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="btn-quest"
            >
              Begin Your Quest !
            </motion.button>
          </div>
        </div>
      </section>

      {/* --- FAQ --- */}
      <section id="faqs" className="container section-wrapper">
        <h2 className="section-title text-center text-lg-start">FAQs</h2>
        <div className="row g-4">
          <div className="col-md-6">
            <div className="glass-card">
              <h4 className="fw-bold mb-3 text-uppercase" style={{color: '#a5b4fc'}}>What is D3crypt?</h4>
              <p className="opacity-75 small">An online quiz designed to challenge your knowledge across 5 exciting categories: TV Shows, Movies, Personalities, and Technology.</p>
            </div>
          </div>
          <div className="col-md-6">
            <div className="glass-card">
              <h4 className="fw-bold mb-3 text-uppercase" style={{color: '#a5b4fc'}}>Who can Participate?</h4>
              <p className="opacity-75 small">The event is open to all Undergraduate branches and colleges.</p>
            </div>
          </div>
          <div className="col-12">
            <div className="glass-card d-flex align-items-center justify-content-between flex-wrap gap-4">
              <div>
                <h4 className="fw-bold mb-2 text-uppercase" style={{color: '#a5b4fc'}}>Prize Pool</h4>
                <p className="m-0 opacity-75 small">Top three position holders score cash awards. Total Prize Pool: INR 4,000.</p>
              </div>
              <button className="btn-signin" style={{background: 'white', color: 'black'}}>READ MORE &rarr;</button>
            </div>
          </div>
        </div>
      </section>

      {/* --- ABOUT --- */}
      <section id="about" className="container section-wrapper">
        <h2 className="section-title text-center text-lg-start">About Us</h2>
        <div className="row g-4 align-items-stretch">
          <div className="col-md-4">
            <div className="glass-card d-flex align-items-center">
              <p className="fw-bold text-center w-100 m-0 small text-uppercase">Organized by the IEEE Student Branch Manipal.</p>
            </div>
          </div>
          <div className="col-md-4">
            <div className="glass-card d-flex flex-column align-items-center justify-content-center">
              <div style={{fontSize: '3rem'}}>⚓</div>
              <h4 className="fw-bold mt-2">IEEE SBM</h4>
            </div>
          </div>
          <div className="col-md-4">
            <div className="glass-card d-flex align-items-center">
              <p className="fw-bold text-center w-100 m-0 small text-uppercase">A platform to test problem-solving skills through puzzles.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- RULES --- */}
      <section id="rules" className="container section-wrapper">
        <h2 className="section-title text-center text-lg-end">Rules</h2>
        <div className="row g-4 justify-content-end">
          {[
            "The contest tests your resolution to hunt down clues.",
            "Starting Jan 19th, you have 3 hours to answer 40 questions.",
            "In case of a scoring dispute, the admin's decision is final."
          ].map((rule, i) => (
            <div className="col-md-4" key={i}>
              <div className="glass-card">
                <p className="fw-bold m-0 small text-uppercase">{rule}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- FOOTER --- */}
      <section id="contact" className="container-fluid py-5 mt-5" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(20px)' }}>
        <div className="container text-center">
          <h2 className="fw-bold mb-5 display-5 text-uppercase">Contact</h2>
          <div className="row g-5">
            <div className="col-md-4"><h5 className="fw-bold">IEEEMANIPAL.COM</h5></div>
            <div className="col-md-4"><p className="small opacity-75">D3CRYPT IS HERE!</p></div>
            <div className="col-md-4"><h5 className="fw-bold">FOLLOW US</h5></div>
          </div>
        </div>
      </section>

    </div>
  );
};

export default Home;