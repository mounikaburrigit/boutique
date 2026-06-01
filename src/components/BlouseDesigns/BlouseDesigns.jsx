import "./BlouseDesigns.css";

const BlouseDesigns = () => {
  const blouses = [
    "https://images.unsplash.com/photo-1495385794356-15371f348c31",

    "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f",

    "https://images.unsplash.com/photo-1524504388940-b1c1722653e1",
  ];

  return (
    <section className="blouse">

      <div className="section-top">

        <p>Designer Blouses</p>

        <h2>
          Modern Blouse Designs
        </h2>

      </div>

      <div className="blouse-grid">

        {blouses.map((each, index) => (
          <div
            className="blouse-card"
            key={index}
          >

            <img
              src={each}
              alt="blouse"
            />

          </div>
        ))}

      </div>

    </section>
  );
};

export default BlouseDesigns;