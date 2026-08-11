import { Link } from "react-router-dom";
import heroImage from "./assets/hero.jpg";

function CallToAction() {
  return (
    <section className="hero">
      <div className="container hero-content">
        <div className="hero-copy">
          <h1>Little Lemon</h1>
          <h2>Chicago</h2>

          <p>
            We are a family-owned Mediterranean restaurant, focused on
            traditional recipes served with a modern twist.
          </p>

          <Link className="button primary-button" to="/booking">
            Reserve a Table
          </Link>
        </div>

        <div className="hero-image-wrapper">
          <img
            className="hero-image"
            src={heroImage}
            alt="Little Lemon restaurant food"
          />
        </div>
      </div>
    </section>
  );
}

export default CallToAction;