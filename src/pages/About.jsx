import Navbar from "../components/Navbar/Navbar";

import Footer from "../components/Footer/Footer";

import "./About.css";

const About = () => {
  return (
    <>
      <Navbar />

      <section className="about-page">

        <div className="about-hero">

          <div className="about-overlay"></div>

          <div className="about-content">

            <p>
              About Our Boutique
            </p>

            <h1>
              Luxury Fashion &
              Bridal Collections
            </h1>

          </div>

        </div>

        <div className="about-container">

          <div className="about-left">

            <img
              src="https://images.unsplash.com/photo-1496747611176-843222e1e57c"
              alt="boutique"
            />

          </div>

          <div className="about-right">

            <p className="small-title">
              Welcome To Luxe Boutique
            </p>

            <h2>
              Premium Boutique Fashion
              For Every Occasion
            </h2>

            <p className="about-description">
              Luxe Boutique is a modern fashion
              boutique specializing in bridal wear,
              designer sarees, lehengas, boutique
              blouses and luxury party collections.
            </p>

            <p className="about-description">
              We focus on elegant designs,
              premium quality fabrics and unique
              boutique collections crafted for
              weddings, parties and special events.
            </p>

            <div className="about-features">

              <div className="feature-card">
                <h3>500+</h3>
                <p>Happy Clients</p>
              </div>

              <div className="feature-card">
                <h3>100+</h3>
                <p>Designer Collections</p>
              </div>

              <div className="feature-card">
                <h3>10+</h3>
                <p>Years Experience</p>
              </div>

            </div>

          </div>

        </div>

        <div className="mission-section">

          <div className="mission-box">

            <h2>
              Our Mission
            </h2>

            <p>
              Our mission is to provide elegant,
              stylish and luxurious boutique
              fashion collections that make every
              woman feel confident and beautiful.
            </p>

          </div>

          <div className="mission-box">

            <h2>
              Why Choose Us
            </h2>

            <ul>

              <li>
                Premium Bridal Collections
              </li>

              <li>
                Customized Blouse Designs
              </li>

              <li>
                Luxury Sarees & Lehengas
              </li>

              <li>
                Modern Boutique Fashion
              </li>

              <li>
                Personalized Styling Support
              </li>

            </ul>

          </div>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default About;