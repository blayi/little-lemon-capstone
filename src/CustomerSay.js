const testimonials = [
  {
    name: "Naledi",
    initials: "NB",
    rating: 5,
    review: "The food was fresh, delicious and full of flavour.",
  },
  {
    name: "Michael",
    initials: "MD",
    rating: 5,
    review: "The service was friendly and the atmosphere was wonderful.",
  },
  {
    name: "Amina",
    initials: "AK",
    rating: 4,
    review: "I loved the Greek salad and will definitely return.",
  },
  {
    name: "James",
    initials: "JM",
    rating: 5,
    review: "A wonderful restaurant for enjoying dinner with family.",
  },
];

function CustomersSay() {
  return (
    <section
      className="testimonials"
      aria-labelledby="testimonials-heading"
    >
      <div className="container">
        <h2 id="testimonials-heading">Testimonials</h2>

        <div className="testimonial-cards">
          {testimonials.map((customer) => (
            <article
              className="testimonial-card"
              key={customer.name}
            >
              <p
                className="rating"
                aria-label={`${customer.rating} out of 5 stars`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <span aria-hidden="true" key={index}>
                    {index < customer.rating ? "\u2605" : "\u2606"}
                  </span>
                ))}
              </p>

              <div className="customer-profile">
                <span className="customer-avatar" aria-hidden="true">
                  {customer.initials}
                </span>

                <strong>{customer.name}</strong>
              </div>

              <blockquote>
                <p>{customer.review}</p>
              </blockquote>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default CustomersSay;