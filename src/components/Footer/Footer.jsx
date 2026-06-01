import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">

          <h2>
            LUXE
          </h2>

          <p>
            Luxury boutique collections for
            bridal wear, sarees and designer
            fashion.
          </p>

        </div>

        <div className="footer-box">

          <h3>
            Quick Links
          </h3>

          <ul>

            <li>Home</li>

            <li>Collections</li>

            <li>Gallery</li>

            <li>Contact</li>

          </ul>

        </div>

        <div className="footer-box">

          <h3>
            Contact
          </h3>

          <p>
            Hyderabad, India
          </p>

          <p>
            +91 98765 43210
          </p>

          <p>
            luxeboutique@gmail.com
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;