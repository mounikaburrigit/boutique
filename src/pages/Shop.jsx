import Navbar from "../components/Navbar/Navbar";

import Footer from "../components/Footer/Footer";

import products from "../data/products";

import "./Shop.css";

const Shop = () => {
  return (
    <>
      <Navbar />

      <section className="shop-page">

        <div className="shop-hero">

          <div className="shop-overlay"></div>

          <div className="shop-hero-content">

            <p>
              Luxury Boutique Collection
            </p>

            <h1>
              Explore Fashion Collections
            </h1>

          </div>

        </div>

        <div className="shop-container">

          <div className="shop-top">

            <div>
              <p className="small-title">
                Trending Products
              </p>

              <h2>
                Designer Boutique Wear
              </h2>
            </div>

            <button>
              View All Collection
            </button>

          </div>

          <div className="shop-grid">

            {products.map(each => (
              <div
                className="shop-card"
                key={each.id}
              >

                <div className="shop-image">

                  <img
                    src={each.image}
                    alt={each.title}
                  />

                  <div className="shop-icons">

                    <span>❤</span>

                    <span>🛒</span>

                  </div>

                </div>

                <div className="shop-content">

                  <span className="category">
                    {each.category}
                  </span>

                  <h3>
                    {each.title}
                  </h3>

                  <div className="price-row">

                    <p>
                      {each.price}
                    </p>

                    <button>
                      Add To Cart
                    </button>

                  </div>

                </div>

              </div>
            ))}

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Shop;