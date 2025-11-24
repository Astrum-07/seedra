import React, { useState } from "react";
import Logo from "../assets/img/Logo.png";
import { Link, NavLink } from "react-router-dom";

const Header = () => {

  const [isMenuOpen, setIsMenuOpen] = useState(false);


 
  return (
    <header className="py-4 shadow-[0_4px_12px_0_rgba(207,207,207,0.25)] relative z-30 bg-white ">
      <div className="mycontainer">
        <nav className="navbar flex items-center justify-between gap-2">

          <Link to="/" onClick={() => setIsMenuOpen(false)}>
            <img src={Logo} alt="Seedra Logo" />
          </Link>


          <nav className="hidden lg:flex items-center gap-3">
            <NavLink to={"/product"} className={({ isActive }) => `transition-colors hover:text-green-600 ${isActive ? "text-green-600 font-semibold" : ""}`}>
              ALL PRODUCTS
            </NavLink>
            <div className="h-5 w-0.5 bg-gray-300"></div>
            <NavLink to={"/about"} className={({ isActive }) => `transition-colors hover:text-green-600 ${isActive ? "text-green-600 font-semibold" : ""}`}>
              ABOUT SEEDRA
            </NavLink>
            <div className="h-5 w-0.5 bg-gray-300"></div>
            <NavLink to={"/blog"} className={({ isActive }) => `transition-colors hover:text-green-600 ${isActive ? "text-green-600 font-semibold" : ""}`}>
              OUR BLOG
            </NavLink>
            <div className="h-5 w-0.5 bg-gray-300"></div>
            <NavLink to={"/contact"} className={({ isActive }) => `transition-colors hover:text-green-600 ${isActive ? "text-green-600 font-semibold" : ""}`}>
              CONTACTS
            </NavLink>
          </nav>


          <nav className="hidden lg:flex items-center gap-3">
            <Link to="#" className="text-gray-400 text-2xl hover:text-green-600 transition-colors"><i className="fa-brands fa-instagram"></i></Link>
            <Link to="#" className="text-gray-400 text-2xl hover:text-green-600 transition-colors"><i className="fa-brands fa-facebook"></i></Link>
            <form className="border border-solid border-gray-400 py-2 px-3.5 rounded-full flex items-center gap-3">
              <span className="text-gray-400 text-xl"><i className="fa-solid fa-magnifying-glass"></i></span>
              <input className="outline-none w-full" type="search" placeholder="Search" />
            </form>
            <Link to="#" className="text-green-600 text-2xl hover:text-green-500 transition-colors"><i className="fa-regular fa-heart"></i></Link>
            <Link to="#" className="text-green-600 text-2xl hover:text-green-500 transition-colors"><i className="fa-solid fa-cart-shopping"></i></Link>
          </nav>


          <div className="lg:hidden flex items-center gap-4">
            <Link to="#" className="text-green-600 text-2xl"><i className="fa-regular fa-heart"></i></Link>
            <Link to="#" className="text-green-600 text-2xl"><i className="fa-solid fa-cart-shopping"></i></Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="text-3xl text-gray-700 z-50 relative">
              {isMenuOpen ? <i className="fa-solid fa-xmark"></i> : <i className="fa-solid fa-bars"></i>}
            </button>
          </div>
        </nav>
      </div>

     


      <div 
        className={`
          fixed top-0 left-0 h-screen w-3/4 max-w-sm bg-white shadow-xl z-50 p-6 flex flex-col gap-8
          transform transition-transform duration-300 ease-in-out lg:hidden
          ${isMenuOpen ? 'translate-x-0' : '-translate-x-full'}
        `}
      >

        <nav>

            <form className="border border-solid border-gray-400 py-2 px-3.5 rounded-full flex items-center gap-3 w-full mb-8">
              <span className="text-gray-400 text-xl"><i className="fa-solid fa-magnifying-glass"></i></span>
              <input className="outline-none w-full bg-transparent" type="search" placeholder="Search" />
            </form>

            <ul className="flex flex-col items-start gap-6 text-lg">
                <li><NavLink to={"/product"} onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-green-600 font-semibold" : ""}`}>ALL PRODUCTS</NavLink></li>
                <li><NavLink to={"/about"} onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-green-600 font-semibold" : ""}`}>ABOUT SEEDRA</NavLink></li>
                <li><NavLink to={"/blog"} onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-green-600 font-semibold" : ""}`}>OUR BLOG</NavLink></li>
                <li><NavLink to={"/contact"} onClick={() => setIsMenuOpen(false)} className={({ isActive }) => `${isActive ? "text-green-600 font-semibold" : ""}`}>CONTACTS</NavLink></li>
            </ul>
        </nav>

        <div className="mt-auto flex items-center justify-center gap-6">
            <Link to="#" className="text-gray-400 text-3xl"><i className="fa-brands fa-instagram"></i></Link>
            <Link to="#" className="text-gray-400 text-3xl"><i className="fa-brands fa-facebook"></i></Link>
        </div>
      </div>
    </header>
  );
};

export default Header;