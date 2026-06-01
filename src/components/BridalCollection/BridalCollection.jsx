import "./BridalCollection.css";

const BridalCollection = () => {
  return (
    <section className="bridal">

      <div className="bridal-left">

        <img
          src="https://images.unsplash.com/photo-1529139574466-a303027c1d8b"
          alt="bridal"
        />

      </div>

      <div className="bridal-right">

        <p>Bridal Collection</p>

        <h2>
          Luxury Bridal Wear
        </h2>

        <p className="bridal-description">
          Explore premium bridal lehengas,
          wedding sarees and designer
          boutique collections.
        </p>

        <button>
          Explore Bridal Wear
        </button>

      </div>

    </section>
  );
};

export default BridalCollection;