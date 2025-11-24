import React from "react";
import { Link, NavLink } from "react-router-dom";
import Logo from "../assets/img/Logo.png";

const Footer = () => {
  return (
    <div>
      <footer className="py-12">
        <div className="mycontainer">
          <div className="top">
            <nav className="flex md:flex-row flex-col justify-between items-center gap-3">
              <NavLink
                to={"/product"}
                className={({ isActive }) =>
                  `transition-colors hover:text-green-600 ${
                    isActive ? "text-green-600 font-semibold" : ""
                  }`
                }
              >
                ALL PRODUCTS
              </NavLink>
              <div className="md:h-5 h-0.5 md:w-0.5 w-full bg-gray-300"></div>
              <NavLink
                to={"/about"}
                className={({ isActive }) =>
                  `transition-colors hover:text-green-600 ${
                    isActive ? "text-green-600 font-semibold" : ""
                  }`
                }
              >
                ABOUT SEEDRA
              </NavLink>
              <div className="md:h-5 h-0.5 md:w-0.5 w-full bg-gray-300"></div>
              <NavLink
                to={"/blog"}
                className={({ isActive }) =>
                  `transition-colors hover:text-green-600 ${
                    isActive ? "text-green-600 font-semibold" : ""
                  }`
                }
              >
                OUR BLOG
              </NavLink>
              <div className="md:h-5 h-0.5 md:w-0.5 w-full bg-gray-300"></div>

              <Link to="/">
                <img src={Logo} alt="Seedra Logo" />
              </Link>
              <div className="md:h-5 h-0.5 md:w-0.5 w-full bg-gray-300"></div>

              <NavLink
                to={"/contact"}
                className={({ isActive }) =>
                  `transition-colors hover:text-green-600 ${
                    isActive ? "text-green-600 font-semibold" : ""
                  }`
                }
              >
                Terms&Conditions
              </NavLink>

              <div className="md:h-5 h-0.5 md:w-0.5 w-full bg-gray-300"></div>
              <NavLink
                to={"/contact"}
                className={({ isActive }) =>
                  `transition-colors hover:text-green-600 ${
                    isActive ? "text-green-600 font-semibold" : ""
                  }`
                }
              >
                Privacy Policy{" "}
              </NavLink>
            </nav>
          </div>

          <hr className="text-green-600 my-4" />

          <div className="bot flex items-center justify-between gap-2">
            <div className="l flex items-center gap-2">
              <Link
                to="#"
                className="text-gray-400 text-2xl hover:text-green-600 transition-colors"
              >
                <i className="fa-brands fa-instagram"></i>
              </Link>
              <Link
                to="#"
                className="text-gray-400 text-2xl hover:text-green-600 transition-colors"
              >
                <i className="fa-brands fa-facebook"></i>
              </Link>
            </div>

            <p className="text-sm text-gray-500">All rights reserved</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
