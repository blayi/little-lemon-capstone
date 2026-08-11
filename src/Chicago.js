import chefsTalking from "./assets/Mario and Adrian b.jpg";
import chefsSmiling from "./assets/Mario and Adrian A.jpg";

function Chicago() {
  return (
    <section
      className="about"
      aria-labelledby="about-heading"
    >
      <div className="container about-content">
        <div className="about-copy">
          <h2 id="about-heading">Little Lemon</h2>
          <h3>Chicago</h3>

          <p>
            Little Lemon is a charming neighbourhood restaurant
            serving traditional Mediterranean recipes with a modern
            twist.
          </p>

          <p>
            The restaurant was founded by Mario and Adrian, who share
            a passion for fresh ingredients, welcoming service and
            memorable food.
          </p>
        </div>

        <div className="about-images">
          <img
            className="about-image about-image-one"
            src={chefsTalking}
            alt="Mario and Adrian talking in the kitchen"
          />

          <img
            className="about-image about-image-two"
            src={chefsSmiling}
            alt="Mario and Adrian smiling in the kitchen"
          />
        </div>
      </div>
    </section>
  );
}

export default Chicago;