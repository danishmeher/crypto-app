import React, { useContext, useState } from "react";
import logo from "../assets/logo.png";
import "./navbar.css";
import { CoinContext } from "./coinContextDef";
import { Link, NavLink } from "react-router-dom";

const Navbar = () => {
  const { currency, setcurrency } = useContext(CoinContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const changeHandler = (event) => {
    switch (event.target.value) {
      case "USD":
        setcurrency({ name: "USD", symbol: "$" });
        break;
      case "EUR":
        setcurrency({ name: "EUR", symbol: "€" });
        break;
      case "INR":
        setcurrency({ name: "INR", symbol: "₹" });
        break;
      case "PKR":
        setcurrency({ name: "PKR", symbol: "Rs" });
        break;
      default:
        setcurrency({ name: "USD", symbol: "$" });
        break;
    }
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="navbar">
      <Link to="/" onClick={closeMenu}>
        <img src={logo} alt="CryptoPlace Logo" className="logo" />
      </Link>

      <ul className={menuOpen ? "nav-links open" : "nav-links"}>
        <li>
          <NavLink to="/" end onClick={closeMenu}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/features" onClick={closeMenu}>
            Features
          </NavLink>
        </li>
        <li>
          <NavLink to="/pricing" onClick={closeMenu}>
            Price
          </NavLink>
        </li>
        <li>
          <NavLink to="/blog" onClick={closeMenu}>
            Blog
          </NavLink>
        </li>
      </ul>

      <div className="nav-right">
        <select value={currency.name} onChange={changeHandler}>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="INR">INR</option>
          <option value="PKR">PKR</option>
        </select>

        <button
          type="button"
          className="menu-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
