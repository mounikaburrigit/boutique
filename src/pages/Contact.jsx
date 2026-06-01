import Navbar from "../components/Navbar/Navbar";

import Footer from "../components/Footer/Footer";

import "./Contact.css";

const Contact = () => {
  return (
    <>
      <Navbar />

      <section className="contact-page">

        <div className="contact-hero">

          <div className="contact-overlay"></div>

          <div className="contact-hero-content">

            <p>
              Contact Boutique
            </p>

            <h1>
              Get In Touch With Us
            </h1>

          </div>

        </div>

        <div className="contact-container">

          <div className="contact-left">

            <p className="small-title">
              Contact Information
            </p>

            <h2>
              Let's Talk About Fashion
            </h2>

            <p className="contact-description">
              Contact our boutique for bridal
              collections, designer sarees,
              blouse designs and personalized
              fashion styling.
            </p>

            <div className="contact-info">

              <div className="info-box">

                <h3>
                  Location
                </h3>

                <p>
                  Hyderabad, India
                </p>

              </div>

              <div className="info-box">

                <h3>
                  Phone
                </h3>

                <p>
                  +91 98765 43210
                </p>

              </div>

              <div className="info-box">

                <h3>
                  Email
                </h3>

                <p>
                  luxeboutique@gmail.com
                </p>

              </div>

              <div className="info-box">

                <h3>
                  Instagram
                </h3>

                <p>
                  @luxeboutique
                </p>

              </div>

            </div>

          </div>

          <div className="contact-right">

            <form className="contact-form">

              <input
                type="text"
                placeholder="Your Name"
              />

              <input
                type="email"
                placeholder="Your Email"
              />

              <input
                type="text"
                placeholder="Phone Number"
              />

              <textarea
                rows="6"
                placeholder="Your Message"
              ></textarea>

              <button type="submit">
                Send Message
              </button>

            </form>

          </div>

        </div>

        <div className="map-section">

          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243646.9050962289!2d78.2432328347039!3d17.412608641835287!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99d8f2d6e8f7%3A0x8e3b5d63f7d4f7d!2sHyderabad!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
            allowFullScreen=""
            loading="lazy"
          ></iframe>

        </div>

      </section>

      <Footer />
    </>
  );
};

export default Contact;