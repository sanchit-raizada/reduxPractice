import { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-router-dom";
import NavItem from "../NavItem";
import { nav } from "@/data/data";
import Icon from "../Icon";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="w-full bg-white fixed top-0 z-50 shadow-md">
      <div className="flex justify-between items-center px-4 py-3">
        
        <div className="sm:hidden">
          {!menuOpen && (
            <FaBars
              size={24}
              className="cursor-pointer"
              onClick={() => setMenuOpen(true)}
            />
          )}
        </div>


        <div className="text-3xl font-bold">
          <Link to="/">
            WOOD<span className="text-yellow-500">COM</span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden sm:flex space-x-6 items-center">
          {nav.map((item, index) => (
            <NavItem key={index} to={item.path} label={item.text} />
          ))}
        </div>

        <div>
          <Icon/>
        </div>


      </div>

      {/* Mobile Sidebar Nav */}
      <div
        className={`fixed top-0 left-0 h-full w-64 bg-white z-[9999] transform transition-transform duration-300 ease-in-out ${
          menuOpen ? "translate-x-0" : "-translate-x-full"
        } sm:hidden`}
      >
        {/* Close Icon */}
        <div className="flex justify-end p-4">
          <FaTimes
            size={24}
            className="cursor-pointer"
            onClick={() => setMenuOpen(false)}
          />
        </div>

        {/* Vertical Menu List */}
        <ul className="flex flex-col px-6 space-y-4">
          {nav.map((item, index) => (
            <NavItem key={index} to={item.path} label={item.text} />
          ))}
        </ul>
      </div>
    </header>
  );
};

export default Header;
