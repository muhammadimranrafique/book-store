import React from "react";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
  FaBook,
} from "react-icons/fa";
import footerLogo from "../../assets/website/logo.png";

const quickLinks = [
  { title: "Home", link: "#" },
  { title: "Books", link: "#books" },
  { title: "Services", link: "#services" },
  { title: "About", link: "#about" },
  { title: "Contact", link: "#contact" },
];

const categories = [
  { title: "Fiction", link: "#" },
  { title: "Science", link: "#" },
  { title: "History", link: "#" },
  { title: "Philosophy", link: "#" },
  { title: "Self-Help", link: "#" },
];

const socialLinks = [
  { icon: FaFacebook, href: "#", label: "Facebook", hoverColor: "hover:text-blue-500" },
  { icon: FaTwitter, href: "#", label: "Twitter", hoverColor: "hover:text-sky-400" },
  { icon: FaInstagram, href: "#", label: "Instagram", hoverColor: "hover:text-pink-500" },
  { icon: FaLinkedin, href: "#", label: "LinkedIn", hoverColor: "hover:text-blue-600" },
  { icon: FaGithub, href: "#", label: "GitHub", hoverColor: "hover:text-gray-900 dark:hover:text-white" },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-100 dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
      <div className="container py-12 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Company Section */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <img src={footerLogo} alt="Books Store Logo" className="w-10 h-10 object-contain" />
              <h2 className="text-xl font-bold text-dark dark:text-white">
                Books Store
              </h2>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
              Your gateway to a world of knowledge and imagination. We curate the finest collection of books across every genre, delivering literary excellence to your doorstep.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  className={`w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center text-gray-600 dark:text-gray-400 ${social.hoverColor} transition-all duration-300 hover:scale-110 hover:shadow-md`}
                >
                  <social.icon className="text-sm" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <nav aria-label="Quick Links">
            <h3 className="text-base font-semibold text-dark dark:text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.title}>
                  <a
                    href={link.link}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-secondary transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="Book Categories">
            <h3 className="text-base font-semibold text-dark dark:text-white mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5">
              {categories.map((category) => (
                <li key={category.title}>
                  <a
                    href={category.link}
                    className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary dark:hover:text-secondary transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {category.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact Info */}
          <div>
            <h3 className="text-base font-semibold text-dark dark:text-white mb-4">
              Contact Us
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaEnvelope className="text-primary dark:text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  support@booksstore.com
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaPhone className="text-primary dark:text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  +1 (555) 123-4567
                </span>
              </li>
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary dark:text-secondary mt-0.5 flex-shrink-0" />
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  123 Library Lane, Book City, BC 10001
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-gray-200 dark:border-gray-800">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-gray-500 dark:text-gray-500 text-center sm:text-left">
            &copy; {currentYear} Books Store. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-500">
            <span>Made with</span>
            <FaBook className="text-primary dark:text-secondary text-xs" />
            <span>for book lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
