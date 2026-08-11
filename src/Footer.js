import { Link } from "react-router-dom";
import logo from "./assets/Logo .svg";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" aria-label="Little Lemon home page">
            <img
              className="footer-logo"
              src={logo}
              alt="Little Lemon"
            />
          </Link>
        </div>

        <div className="footer-column">
          <h2>Navigation</h2>

          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/menu">Menu</Link></li>
            <li><Link to="/booking">Reservations</Link></li>
            <li><Link to="/order-online">Order Online</Link></li>
            <li><Link to="/login">Login</Link></li>
          </ul>
        </div>

        <div className="footer-column">
          <h2>Contact</h2>

          <address>
            <p>123 Lemon Street</p>
            <p>Chicago, Illinois</p>

            <p>
              <a href="tel:+13125550123">
                (312) 555-0123
              </a>
            </p>

            <p>
              <a href="mailto:hello@littlelemon.com">
                hello@littlelemon.com
              </a>
            </p>
          </address>
        </div>

        <div className="footer-column">
          <h2>Social Media</h2>

          <ul>
            <li>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
              >
                Instagram
              </a>
            </li>

            <li>
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
              >
                Facebook
              </a>
            </li>

            <li>
              <a
                href="https://x.com/"
                target="_blank"
                rel="noreferrer"
              >
                X
              </a>
            </li>
          </ul>
        </div>

        <p className="footer-copyright">
          &copy; 2026 Little Lemon. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;