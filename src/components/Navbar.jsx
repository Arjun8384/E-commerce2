import { IoMdSearch } from "react-icons/io";
import { FaRegHeart } from "react-icons/fa";
import { IoCartOutline } from "react-icons/io5";
import { VscAccount } from "react-icons/vsc";
import React, { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };
  return (
    <header className="header">
      <div className="navHead"><ul>
        <li><a href="#" onClick={(e) => {e.preventDefault(); toggleDropdown();}}>
          <img src="src\assets\hamburger.png" alt="" height="20px" /></a></li></ul>
          {isOpen && (
            <div className="dropdown">
              <a href="./"><button>Home</button></a>
              <a href="#"><button>Wallet</button></a>
              <a href="#"><button>Contact</button></a>
              <a href="#"><button>About</button></a>
              <a href="#"><button id="loggedIn">Login</button></a>
              </div>
          )}
      </div>
      <img src="src\assets\1600w-ABoOPrHi6D8.webp" alt="Logo Here" className="nav_logo"/>
      <div className="header-icons">
        <span className="icon"><IoMdSearch/></span>
        <span className="icon"><FaRegHeart /></span>
        <span className="icon"><IoCartOutline /></span>
        <span className="icon"><VscAccount /></span>
      </div>
    </header>
  );
};

export default Navbar;