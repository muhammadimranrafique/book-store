import React from "react";
import Img1 from "../../assets/books/book2.jpg";
import Img2 from "../../assets/books/book1.jpg";
import Img3 from "../../assets/books/book3.jpg";
import { FaStar } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

const ServicesData = [
  {
    id: 1,
    img: Img1,
    title: "His Life",
    author: "John Smith",
    rating: 4.8,
    description:
      "A captivating memoir that takes you through an extraordinary journey of self-discovery and triumph.",
  },
  {
    id: 2,
    img: Img2,
    title: "Who's There",
    author: "Sarah Johnson",
    rating: 4.6,
    description:
      "A thrilling mystery that keeps you guessing until the very last page. A must-read bestseller.",
  },
  {
    id: 3,
    img: Img3,
    title: "Lost Boy",
    author: "Michael Davis",
    rating: 4.9,
    description:
      "An emotional coming-of-age story that resonates with readers of all ages and backgrounds.",
  },
];

const Services = ({ handleOrderPopup }) => {
  return (
    <>
      <span id="services"></span>
      <section className="py-16">
        <div className="container">
          <SectionTitle
            subtitle="Trending Books"
            title="Best Sellers"
            description="Discover the most popular books loved by thousands of readers worldwide."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 place-items-center">
            {ServicesData.map((service) => (
              <div
                key={service.id}
                data-aos="zoom-in"
                data-aos-delay={service.id * 100}
                className="relative group w-full max-w-[320px]"
              >
                {/* Gradient border on hover */}
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm"></div>
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden">
                  {/* Bestseller Badge */}
                  <div className="absolute top-3 right-3 z-10">
                    <span className="bg-gradient-to-r from-primary to-secondary text-white text-xs font-semibold px-3 py-1 rounded-full">
                      Bestseller
                    </span>
                  </div>
                  {/* Book Cover */}
                  <div className="h-[200px] overflow-hidden">
                    <img
                      src={service.img}
                      alt={`Cover of ${service.title}`}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  {/* Content */}
                  <div className="p-5">
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                      {Array.from({ length: 5 }, (_, i) => (
                        <FaStar
                          key={i}
                          className={`text-sm ${
                            i < Math.floor(service.rating)
                              ? "text-yellow-500"
                              : "text-gray-300 dark:text-gray-600"
                          }`}
                        />
                      ))}
                      <span className="text-xs text-gray-500 ml-1">
                        ({service.rating})
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">
                      {service.author}
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-2 line-clamp-2">
                      {service.description}
                    </p>
                    <button
                      className="mt-4 w-full bg-gradient-to-r from-primary to-secondary text-white py-2 px-4 rounded-full font-medium text-sm hover:opacity-90 transition-opacity duration-200"
                      onClick={handleOrderPopup}
                    >
                      Order Now
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Services;
