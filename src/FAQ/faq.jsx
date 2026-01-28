import { useState } from "react";
import PropTypes from "prop-types"; // <--- 1. ADD THIS IMPORT
import { motion, AnimatePresence } from "framer-motion";
import "./faq.css";

const questions = [
  {
    id: 1,
    question: "When is the event?",
    answer: "D3CRYPT is live from 6th April 6 P.M. to 8th April 6 P.M. It's a 48-hour marathon of wit and logic."
  },
  {
    id: 2,
    question: "Who can participate?",
    answer: "Open to ALL undergraduate students from any college. If you have a brain and an internet connection, you are in."
  },
  {
    id: 3,
    question: "What are the topics?",
    answer: "5 Categories: Technology, Pop Culture, Sports, Life in Manipal, and IEEE history. Expect the unexpected."
  },
  {
    id: 4,
    question: "Prize Money?",
    answer: "Yes! Total prize pool is INR 4,000 for the top three masterminds. Cash in hand, glory forever."
  },
  {
    id: 5,
    question: "Marking Scheme?",
    answer: "Easy (100), Medium (200), Hard (300). Score drops with attempts (100% -> 90% -> 80% -> 50%). 3-streak gives +20 bonus."
  },
  {
    id: 6,
    question: "Can I take breaks?",
    answer: "Yes. Your progress is saved automatically. Sleep, eat, come back, and crack the code."
  }
];

export default function FAQs() {
  const [activeId, setActiveId] = useState(1);

  return (
    <div className="faq-section-wrapper">
      <motion.h1 
        className="faq-main-title"
        initial={{ opacity: 0, y: -50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        FAQs
      </motion.h1>

      {/* --- DESKTOP: HORIZONTAL GALLERY --- */}
      <div className="d-none d-lg-flex desktop-faq-container">
        {questions.map((q) => (
          <motion.div
            key={q.id}
            layout
            onHoverStart={() => setActiveId(q.id)}
            onClick={() => setActiveId(q.id)}
            className={`faq-panel ${activeId === q.id ? "active" : ""}`}
          >
            <div className="panel-content">
              <motion.h3 
                className="panel-title-vertical"
                animate={{ opacity: activeId === q.id ? 0 : 1 }}
              >
                {q.question}
              </motion.h3>

              <AnimatePresence mode="wait">
                {activeId === q.id && (
                  <motion.div
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 10 }}
                    transition={{ delay: 0.2 }}
                    className="panel-body-horizontal"
                  >
                    <h3>{q.question}</h3>
                    <p>{q.answer}</p>
                    <div className="glow-bar"></div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        ))}
      </div>

      {/* --- MOBILE: FOCUS STACK --- */}
      <div className="d-flex d-lg-none mobile-faq-container">
        {questions.map((q) => (
          <MobileAccordionItem 
            key={q.id} 
            data={q} 
            isOpen={activeId === q.id} 
            onClick={() => setActiveId(activeId === q.id ? null : q.id)} 
          />
        ))}
      </div>
    </div>
  );
}

// --- SMOOTHER MOBILE COMPONENT ---
const MobileAccordionItem = ({ data, isOpen, onClick }) => {
  return (
    <motion.div 
      layout 
      className={`mobile-faq-card ${isOpen ? "open" : ""}`}
      onClick={onClick}
      initial={false}
      // Scale is subtle now (1.02 instead of 1.05) to reduce jitter
      animate={isOpen ? { scale: 1.02, opacity: 1 } : { scale: 1, opacity: 0.8 }}
      transition={{ 
        layout: { duration: 0.4, type: "spring", stiffness: 100, damping: 15 }, // Soft spring
        scale: { duration: 0.3 } // Fast but smooth scale
      }}
    >
      <motion.div layout="position" className="mobile-header">
        <span className="mobile-q-text">{data.question}</span>
        <motion.div 
          className="mobile-icon-wrapper"
          animate={{ rotate: isOpen ? 45 : 0, backgroundColor: isOpen ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0)" }}
          transition={{ duration: 0.3 }}
        >
          <span style={{ fontSize: "1.5rem", fontWeight: "300", lineHeight: 1 }}>+</span>
        </motion.div>
      </motion.div>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            // Standard easing for height is often smoother than spring on mobile
            transition={{ duration: 0.3, ease: "easeInOut" }} 
            className="mobile-body"
          >
            <div className="mobile-divider"></div>
            <p>{data.answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

// --- 2. ADD THIS VALIDATION BLOCK AT THE END ---
MobileAccordionItem.propTypes = {
  data: PropTypes.shape({
    id: PropTypes.number.isRequired,
    question: PropTypes.string.isRequired,
    // Answer can be string or JSX (node)
    answer: PropTypes.oneOfType([
      PropTypes.string,
      PropTypes.node
    ]).isRequired,
  }).isRequired,
  isOpen: PropTypes.bool.isRequired,
  onClick: PropTypes.func.isRequired,
};