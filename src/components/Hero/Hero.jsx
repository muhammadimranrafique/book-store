import React, { useState } from "react";
import Book1 from "../../assets/books/book2.jpg";
import Book2 from "../../assets/books/book1.jpg";
import Book3 from "../../assets/books/book3.jpg";

const ImageList = [
  {
    id: 1,
    img: Book1,
    title: "His Life will forever be Changed",
    description:
      "A gripping tale that takes you on an extraordinary journey through time, challenging everything you thought you knew about destiny and choice.",
  },
  {
    id: 2,
    img: Book2,
    title: "Who's There",
    description:
      "A suspenseful mystery that keeps you on the edge of your seat, unraveling secrets hidden in plain sight.",
  },
  {
    id: 3,
    img: Book3,
    title: "Lost Boy",
    description:
      "An emotional coming-of-age story about finding yourself in a world that constantly tries to define you.",
  },
];

const stats = [
  { label: "Books", value: "10,000+" },
  { label: "Authors", value: "500+" },
  { label: "Readers", value: "100K+" },
];

const Hero = ({ handleOrderPopup }) => {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentBook = ImageList[activeIndex];

  return (
    <section
      id="home"
      className="relative min-h-[550px] sm:min-h-[650px] flex items-center overflow-hidden bg-gray-50 dark:bg-gray-950 dark:text-white duration-200"
    >
      {/* Floating background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-accent/5 rounded-full blur-3xl animate-spin-slow"></div>
      </div>

      <div className="container relative z-10 py-12 sm:py-0">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
          {/* Text content */}
          <div className="flex flex-col gap-5 text-center sm:text-left order-2 sm:order-1">
            <p className="text-sm sm:text-base font-medium text-primary dark:text-secondary animate-fade-in">
              Welcome to BookStore
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight animate-slide-up">
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">
                {currentBook.title}
              </span>
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-sm sm:text-base max-w-lg animate-fade-in">
              {currentBook.description}
            </p>

            {/* CTA Buttons */}
            <div className="flex gap-4 justify-center sm:justify-start animate-fade-in">
              <button
                onClick={handleOrderPopup}
                className="bg-gradient-to-r from-primary to-secondary hover:scale-105 duration-200 text-white py-3 px-6 rounded-full font-medium shadow-lg hover:shadow-xl transition-all"
              >
                Order Now
              </button>
              <a
                href="#books"
                className="border-2 border-primary text-primary dark:text-secondary dark:border-secondary hover:bg-primary hover:text-white dark:hover:bg-secondary dark:hover:text-white py-3 px-6 rounded-full font-medium transition-all duration-200"
              >
                Browse Books
              </a>
            </div>

            {/* Stats row */}
            <div className="flex items-center justify-center sm:justify-start gap-6 mt-4 animate-fade-in">
              {stats.map((stat, index) => (
                <React.Fragment key={stat.label}>
                  <div className="text-center">
                    <p className="text-2xl sm:text-3xl font-bold text-primary dark:text-secondary">
                      {stat.value}
                    </p>
                    <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
                      {stat.label}
                    </p>
                  </div>
                  {index < stats.length - 1 && (
                    <div className="w-px h-10 bg-gray-300 dark:bg-gray-600"></div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          {/* Image section */}
          <div className="flex flex-col items-center justify-center order-1 sm:order-2">
            <div
              className="relative group cursor-pointer"
              style={{ perspective: "1000px" }}
            >
              <div className="transition-transform duration-500 group-hover:[transform:rotateY(6deg)]">
                <img
                  src={currentBook.img}
                  alt={currentBook.title}
                  loading="lazy"
                  className="w-[250px] h-[350px] sm:w-[300px] sm:h-[420px] object-cover rounded-lg shadow-2xl"
                />
              </div>
              {/* Glow effect behind image */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>

            {/* Dot/pill indicators */}
            <div className="flex gap-3 mt-6">
              {ImageList.map((item, index) => (
                <button
                  key={item.id}
                  onClick={() => setActiveIndex(index)}
                  aria-label={`Show ${item.title}`}
                  className={`rounded-full transition-all duration-300 ${
                    activeIndex === index
                      ? "w-8 h-3 bg-gradient-to-r from-primary to-secondary"
                      : "w-3 h-3 bg-gray-300 dark:bg-gray-600 hover:bg-gray-400 dark:hover:bg-gray-500"
                  }`}
                ></button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
