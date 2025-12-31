import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-pink-800 text-white fixed top-0 left-0 w-full z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">

          {/* Logo à gauche */}
          <Link to="/" className="text-2xl font-bold tracking-wider">
            Glam<span className="text-yellow-300">Beauty</span>
          </Link>

          {/* Menu Desktop à droite */}
          <ul className="hidden md:flex gap-6 ml-auto font-semibold">
            <li>
              <Link to="/" className="hover:text-pink-300 transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-pink-300 transition-colors">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/hookstate" className="hover:text-pink-300 transition-colors">
                Hook State
              </Link>
            </li>
          </ul>

          {/* Bouton mobile à droite */}
          <div className="md:hidden ml-auto">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-3xl focus:outline-none"
            >
              ☰
            </button>
          </div>
        </div>
      </div>

      {/* Dropdown Mobile */}
      {isOpen && (
        <ul className="md:hidden bg-pink-700 text-white flex flex-col gap-4 px-4 py-4">
          <li>
            <Link to="/" className="hover:text-pink-300 transition-colors" onClick={() => setIsOpen(false)}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/contact" className="hover:text-pink-300 transition-colors" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </li>
          <li>
            <Link to="/hookstate" className="hover:text-pink-300 transition-colors" onClick={() => setIsOpen(false)}>
              Hook State
            </Link>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;
