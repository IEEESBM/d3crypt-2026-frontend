import React from "react";
import "./App.css";
import ProtectedRoute from "./ProtectedRoute";
// import MobileNavbar from "./MobileNav/MobileNav.jsx";
import Navbar from "./Navbar/Navbar.jsx";
import MobileNav from "./MobileNav/MobileNav.jsx";
import Home from "./Home/Home.jsx";
import H2 from "./Home/H2.jsx";
// import Mobileh2 from "./Home/Mobileh2.jsx";
import Contact from "./Home/Contact.jsx";
import Quiz from "./Quiz/quiz.jsx";
import Rules from "./Rules/rules.jsx";
import FAQs from "./FAQ/faq.jsx";
import Signin from "./Signin/signin.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import ResetPassword from "./Signin/ResetPassword.jsx";
import axios from "axios";

axios.defaults.baseURL = `${import.meta.env.VITE_BACKEND_BASE_URL}/api`;
// axios.defaults.baseURL = "http://localhost:4000/api";
axios.defaults.withCredentials = true;

function LandingPage() {
  return (
    <>
      <Home />
      <Navbar />
      <MobileNav />
      <H2 />
      <Contact />
    </>
  );
}

function App() {
  return (
    <div className="app-container">
      <Navbar />
      <MobileNav />
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/faq" element={<FAQs />} />
        <Route path="/rules" element={<Rules />} />
        <Route path="/signin" element={<Signin />} />
        <Route
          path="/quiz"
          element={
            <ProtectedRoute>
              <Quiz />
            </ProtectedRoute>
          }
        />
        <Route path="/reset-password" element={<ResetPassword />} />
      </Routes>
    </div>
  );
}

export default App;
