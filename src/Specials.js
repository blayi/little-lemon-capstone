import { Link } from "react-router-dom";

import greekSalad from "./assets/greek salad.jpg";
import bruschetta from "./assets/bruchetta.svg";
import lemonDessert from "./assets/lemon dessert.jpg";
import basketIcon from "./assets/Basket.svg";

const specialMeals = [
  {
    name: "Greek Salad",
    price: "$12.99",
    image: greekSalad,
    description:
      "The famous Greek salad of crispy lettuce, peppers, olives and feta cheese, garnished with crunchy garlic and rosemary croutons.",
  },
  {
    name: "Bruschetta",
    price: "$5.99",
    image: bruschetta,
    description:
      "Our bruschetta is made from grilled bread rubbed with garlic and topped with seasoned tomatoes and fresh herbs.",
  },
  {
    name: "Lemon Dessert",
    price: "$5.00",
    image: lemonDessert,
    description:
      "This dessert comes straight from Grandma's recipe book. Every ingredient is locally sourced and authentically prepared.",
  },
];

function Specials() {
  return (
    <section
      className="specials container"
      aria-labelledby="specials-heading"
    >
      <div className="specials-heading">
        <h2 id="specials-heading">This Week’s Specials!</h2>

        <Link className="button" to="/menu">
          Online Menu
        </Link>
      </div>

      <div className="special-cards">
        {specialMeals.map((meal) => (
          <article className="special-card" key={meal.name}>
            <img
              className="special-card-image"
              src={meal.image}
              alt={meal.name}
            />

            <div className="special-card-content">
              <div className="special-card-heading">
                <h3>{meal.name}</h3>
                <span>{meal.price}</span>
              </div>

              <p>{meal.description}</p>

              <Link
                className="delivery-link"
                to="/order-online"
              >
                Order a delivery

                <img
                  className="delivery-icon"
                  src={basketIcon}
                  alt=""
                />
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Specials;