import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">

      <div className="hero-overlay"></div>

      <div className="hero-content">

        <p className="hero-subtitle">
          Luxury Boutique Collection
        </p>

        <h1>
          Elegance Redefined
        </h1>

        <p className="hero-description">
          Discover bridal wear, designer sarees,
          boutique blouses and luxury fashion
          collections for every occasion.
        </p>

        <div className="hero-buttons">

          <button>
            Explore Collection
          </button>

          <button className="outline-btn">
            Book Appointment
          </button>

        </div>

      </div>

    </section>
  );
};

export default Hero;