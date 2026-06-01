import {useState} from "react";

import {Link} from "react-router-dom";

import {HiMenuAlt3} from "react-icons/hi";

import {IoClose} from "react-icons/io5";

import "./Navbar.css";

const Navbar = () => {
  const [showMenu, setShowMenu] = useState(false);

  const toggleMenu = () => {
    setShowMenu(!showMenu);
  };

  return (
    <nav className="navbar">

      <div className="nav-container">

        <h1 className="logo">
          LUXE
        </h1>

        {/* DESKTOP MENU */}

        <ul className="nav-links">

          <li>
            <Link to="/">Home</Link>
          </li>

          <li>
            <Link to="/shop">Shop</Link>
          </li>

          <li>
            <Link to="/about">About</Link>
          </li>

          <li>
            <Link to="/contact">Contact</Link>
          </li>

        </ul>

        <button className="nav-btn">
          Order Now
        </button>

        {/* MOBILE MENU ICON */}

        <div
          className="menu-icon"
          onClick={toggleMenu}
        >
          {showMenu ? (
            <IoClose />
          ) : (
            <HiMenuAlt3 />
          )}
        </div>

      </div>

      {/* MOBILE SIDEBAR */}

      <div
        className={`mobile-menu ${
          showMenu ? "show-menu" : ""
        }`}
      >

        <Link
          to="/"
          onClick={toggleMenu}
        >
          Home
        </Link>

        <Link
          to="/shop"
          onClick={toggleMenu}
        >
          Shop
        </Link>

        <Link
          to="/about"
          onClick={toggleMenu}
        >
          About
        </Link>

        <Link
          to="/contact"
          onClick={toggleMenu}
        >
          Contact
        </Link>

      </div>

    </nav>
  );
};

export default Navbar;