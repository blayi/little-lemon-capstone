import { Link } from "react-router-dom";
import Nav from "./Nav";
import logo from "./assets/Logo.svg";

function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" aria-label="Little Lemon home page">
          <img
            className="site-logo"
            src={logo}
            alt="Little Lemon"
          />
        </Link>

        <Nav />
      </div>
    </header>
  );
}

export default Header;