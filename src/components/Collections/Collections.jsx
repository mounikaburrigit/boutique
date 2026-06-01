import "./Collections.css";

import products from "../../data/products";

const Collections = () => {
  return (
    <section className="collections">

      <div className="section-top">

        <p>Trending Collection</p>

        <h2>
          Boutique Fashion Collections
        </h2>

      </div>

      <div className="collection-grid">

        {products.slice(0, 6).map(each => (
          <div
            className="collection-card"
            key={each.id}
          >

            <img
              src={each.image}
              alt={each.title}
            />

            <div className="collection-content">

              <span>
                {each.category}
              </span>

              <h3>
                {each.title}
              </h3>

              <p>
                {each.price}
              </p>

            </div>

          </div>
        ))}

      </div>

    </section>
  );
};

export default Collections;