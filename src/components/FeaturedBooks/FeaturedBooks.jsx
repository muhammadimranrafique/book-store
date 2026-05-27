import React, { useState, useEffect } from "react";
import books from "../../data/books";
import BookCard from "../ui/BookCard";
import SectionTitle from "../ui/SectionTitle";
import SkeletonLoader from "../ui/SkeletonLoader";

const categories = ["All", "Fiction", "Science", "Philosophy", "History"];

const FeaturedBooks = ({ searchQuery = "", onViewDetails, onToggleWishlist, isInWishlist }) => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [isLoading, setIsLoading] = useState(false);

  const handleCategoryChange = (category) => {
    if (category === activeCategory) return;
    setIsLoading(true);
    setActiveCategory(category);
  };

  useEffect(() => {
    if (isLoading) {
      const timer = setTimeout(() => {
        setIsLoading(false);
      }, 300);
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  const filteredBooks = books.filter((book) => {
    const matchesCategory =
      activeCategory === "All" || book.genre === activeCategory;
    const matchesSearch =
      !searchQuery ||
      book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      book.author.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-16" id="books">
      <div className="container">
        <SectionTitle
          subtitle="Explore Our Collection"
          title="Featured Books"
          description="Discover handpicked books across genres that inspire, educate, and entertain."
        />

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => handleCategoryChange(category)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === category
                  ? "bg-gradient-to-r from-primary to-secondary text-white shadow-md"
                  : "bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Books Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Array.from({ length: 4 }, (_, i) => (
              <SkeletonLoader key={i} type="card" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredBooks.map((book, index) => (
              <div
                key={book.id}
                data-aos="fade-up"
                data-aos-delay={index * 50}
              >
                <BookCard
                  book={book}
                  onViewDetails={onViewDetails}
                  onToggleWishlist={onToggleWishlist}
                  isInWishlist={isInWishlist ? isInWishlist(book.id) : false}
                />
              </div>
            ))}
          </div>
        )}

        {!isLoading && filteredBooks.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              No books found matching your criteria.
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default FeaturedBooks;
