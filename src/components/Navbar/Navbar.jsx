import React, { useState, useEffect } from "react";
import Logo from "../../assets/website/logo.png";
import { FaSearch, FaHeart, FaBars, FaTimes } from "react-icons/fa";
import DarkMode from "./DarkMode";

const NavLinks = [
  { id: 1, name: "Home", link: "#home" },
  { id: 2, name: "Services", link: "#services" },
  { id: 3, name: "Books", link: "#books" },
  { id: 4, name: "About", link: "#about" },
];

const Navbar = ({ handleOrderPopup, onSearchChange, wishlistCount = 0 }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleSearchInput = (e) => {
    const value = e.target.value;
    setSearchQuery(value);
    if (onSearchChange) {
      onSearchChange(value);
    }
  };

  return (
    <header>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? "backdrop-blur-sm bg-white/80 dark:bg-gray-900/80 shadow-md"
            : "bg-white dark:bg-gray-900"
        }`}
        aria-label="Main navigation"
      >
        <div className="container py-3">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <a href="#home" className="font-bold text-2xl sm:text-3xl flex items-center gap-2">
              <img src={Logo} alt="BookStore Logo" className="w-10" />
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                Books
              </span>
            </a>

            {/* Desktop Nav Links */}
            <ul className="hidden md:flex items-center gap-6">
              {NavLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={link.link}
                    aria-label={link.name}
                    className="text-gray-700 dark:text-gray-200 hover:text-primary dark:hover:text-secondary transition-colors duration-200 font-medium"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>

            {/* Right section: search, wishlist, darkmode, order, hamburger */}
            <div className="flex items-center gap-3">
              {/* Search */}
              <div className="relative flex items-center">
                <button
                  onClick={() => setSearchOpen(!searchOpen)}
                  aria-label="Toggle search"
                  className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
                >
                  <FaSearch className="text-lg text-gray-700 dark:text-gray-200" />
                </button>
                <input
                  type="text"
                  placeholder="Search books..."
                  value={searchQuery}
                  onChange={handleSearchInput}
                  className={`absolute right-10 top-1/2 -translate-y-1/2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-full px-4 py-1.5 text-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-primary ${
                    searchOpen
                      ? "w-48 sm:w-64 opacity-100"
                      : "w-0 opacity-0 pointer-events-none"
                  }`}
                  aria-label="Search books"
                />
              </div>

              {/* Wishlist */}
              <button
                aria-label="Wishlist"
                className="relative p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
              >
                <FaHeart className="text-lg text-gray-700 dark:text-gray-200" />
                {wishlistCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-bold">
                    {wishlistCount}
                  </span>
                )}
              </button>

              {/* Dark Mode */}
              <DarkMode />

              {/* Order Button (desktop) */}
              <button
                onClick={handleOrderPopup}
                className="hidden sm:block bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-2 px-5 rounded-full font-medium text-sm"
              >
                Order Now
              </button>

              {/* Hamburger (mobile) */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="md:hidden p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200 relative w-8 h-8 flex items-center justify-center"
              >
                <span
                  className={`absolute w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all duration-300 ${
                    mobileOpen ? "rotate-45 translate-y-0" : "-translate-y-1.5"
                  }`}
                ></span>
                <span
                  className={`absolute w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all duration-300 ${
                    mobileOpen ? "opacity-0" : "opacity-100"
                  }`}
                ></span>
                <span
                  className={`absolute w-5 h-0.5 bg-gray-700 dark:bg-gray-200 transition-all duration-300 ${
                    mobileOpen ? "-rotate-45 translate-y-0" : "translate-y-1.5"
                  }`}
                ></span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Drawer Backdrop */}
        <div
          className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ${
            mobileOpen ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        ></div>

        {/* Mobile Drawer */}
        <div
          className={`fixed top-0 right-0 h-full w-64 bg-white dark:bg-gray-900 z-50 shadow-xl transform transition-transform duration-300 md:hidden ${
            mobileOpen ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="flex justify-between items-center p-4 border-b border-gray-200 dark:border-gray-700">
            <span className="font-bold text-lg text-gray-800 dark:text-white">Menu</span>
            <button
              onClick={() => setMobileOpen(false)}
              aria-label="Close menu"
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200"
            >
              <FaTimes className="text-lg text-gray-700 dark:text-gray-200" />
            </button>
          </div>
          <ul className="flex flex-col p-4 gap-2">
            {NavLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={link.link}
                  onClick={() => setMobileOpen(false)}
                  aria-label={link.name}
                  className="block py-3 px-4 rounded-lg text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-primary dark:hover:text-secondary transition-colors duration-200 font-medium"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
          <div className="p-4">
            <button
              onClick={() => {
                handleOrderPopup();
                setMobileOpen(false);
              }}
              className="w-full bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-3 px-5 rounded-full font-medium"
            >
              Order Now
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
