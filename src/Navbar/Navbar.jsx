import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar-wrapper">
      <div className="navbar-pill">
        {/*logo*/}
        <div className="nav-logo">
          <img src="src\Navbar\logo-dcrypt.png" alt="dcrypt-logo" />
          
          {/*<div className="nav-logo-text">
            <span className="nav-ieee">IEEE</span>
            <span className="nav-manipal">MANIPAL</span>
          </div>*/}
        </div>

        <ul className="nav-links">
          <li className="active">HOME</li>
          <li>FAQS</li>
          <li>ABOUT</li>
          <li>RULES</li>
          <li>CONTACT</li>
        </ul>

        <button className="nav-signin">
          SIGN IN →
        </button>
      </div>
    </nav>
  );
}
