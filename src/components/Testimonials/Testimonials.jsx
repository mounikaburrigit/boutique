import "./Testimonials.css";
import Footer from "../Footer/Footer";
import Navbar from "../Navbar/Navbar";
const Testimonials = () => {
  return (
    <>
    <Navbar/>
    <section className="testimonials">

      <div className="section-top">

        <p>Testimonials</p>

        <h2>
          What Our Clients Say
        </h2>

      </div>

      <div className="testimonial-grid">

        <div className="testimonial-card">
          <p>
            Amazing bridal collections and
            beautiful boutique designs.
          </p>

          <h3>
            Priya Sharma
          </h3>
        </div>

        <div className="testimonial-card">
          <p>
            Elegant sarees and premium
            customer experience.
          </p>

          <h3>
            Sneha Reddy
          </h3>
        </div>

        <div className="testimonial-card">
          <p>
            Loved the blouse designs and
            wedding collection.
          </p>

          <h3>
            Kavya
          </h3>
        </div>

      </div>
     

    </section>
    <Footer/>
    </>
  );
};

export default Testimonials;