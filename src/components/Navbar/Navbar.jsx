// src/components/Navbar/Navbar.jsx
import React, { act, useContext } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.png";
import arrowIcon from "../../assets/arrowIcon.png";
import { CoinContext } from "../../context/CoinContext";
import { Link } from "react-router-dom";


function Navbar() {
  const { setCurrency } = useContext(CoinContext);

  const currencyHandler = (event) => {
    switch (event.target.value) {
      case "usd": {
        setCurrency({ name: "usd", symbol: "$" });
        break;
      }
      case "eur": {
        setCurrency({ name: "eur", symbol: "€" });
        break;
      }
      case "inr": {
        setCurrency({ name: "inr", symbol: "₹" });
        break;
      }
      default: {
        setCurrency({ name: "usd", symbol: "$" });
        break;
      }
    }
  };

  return (
    <div className="navbar">
      <Link to={'/'}>
        <img src={logo} alt="" className="logo" />
      </Link>
      <ul>
        <Link to={'/'}> <li>Home</li> </Link>
        <Link to={'/Feature'}> <li>Feature</li> </Link>
        <Link to={'/Pricing'}> <li>Pricing</li> </Link>
        <Link  to={'/Blogs'}> <li>Blogs</li> </Link>

      </ul>

      <div className="nav-right">
        <select onChange={currencyHandler}>
          <option value="usd">USD</option>
          <option value="eur">EURO</option>
          <option value="inr">INR</option>
        </select>
        <button>
          Sign up <img src={arrowIcon} alt="" />
        </button>
      </div>
    </div>
  );
}

export default Navbar;
