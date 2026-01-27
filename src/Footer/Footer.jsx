import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">

        {/*left*/}
        <div className="footer-left">
          <a href="https://ieeemanipal.com/" target="_blank">
            <img src="src\internet.png" alt="IEEE Manipal" />
            <p>IEEEMANIPAL.COM</p>
          </a>
        </div>

        {/*center*/}
        <div className="footer-center">
          <img src="src\sbmlogo.png" alt="IEEE SB Manipal" />
          <p>D3CRYPT, IEEE SBM’S ANNUAL CRYPTIC HUNT IS HERE!</p>
        </div>

        {/*right*/}
        <div className="footer-right">
          <p>FOLLOW US</p>
          <div className="socials">

            <div className = "insta">
              <a href="https://www.instagram.com/ieeesbm/" target="_blank" rel="noopener noreferrer">
                <img src="src\insta.png" alt="Instagram" />
              </a>
            </div>

            <div className="yt">
              <a href="https://www.youtube.com/@ieeesbm3175" target="_blank" rel="noopener noreferrer">
                <img src="src\yt.png" alt="YouTube" />
              </a>
            </div>

          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;
