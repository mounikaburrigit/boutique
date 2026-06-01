import "./Gallery.css";

const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1496747611176-843222e1e57c",

    "https://images.unsplash.com/photo-1529139574466-a303027c1d8b",

    "https://images.unsplash.com/photo-1483985988355-763728e1935b",

    "https://images.unsplash.com/photo-1495385794356-15371f348c31",

    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",

    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  ];

  return (
    <section className="gallery">

      <div className="section-top">

        <p>Fashion Gallery</p>

        <h2>
          Boutique Collections
        </h2>

      </div>

      <div className="gallery-grid">

        {images.map((each, index) => (
          <div
            className="gallery-card"
            key={index}
          >

            <img
              src={each}
              alt="gallery"
            />

          </div>
        ))}

      </div>

    </section>
  );
};

export default Gallery;