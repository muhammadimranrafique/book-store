import React, { useEffect } from "react";
import StarRatings from "react-star-ratings";
import { FaTimes, FaHeart, FaRegHeart } from "react-icons/fa";
import Button from "../ui/Button";

const BookDetailModal = ({ book, onClose, onOrder, isInWishlist, onToggleWishlist }) => {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "auto";
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  if (!book) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 animate-fadeIn"
      onClick={handleBackdropClick}
      aria-modal="true"
      role="dialog"
    >
      <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200 z-10"
          aria-label="Close modal"
        >
          <FaTimes className="text-lg text-gray-600 dark:text-gray-300" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
          {/* Book Image */}
          <div className="flex items-center justify-center">
            <img
              src={book.image}
              alt={`Cover of ${book.title}`}
              className="w-full max-w-[280px] h-auto rounded-xl shadow-lg object-cover"
            />
          </div>

          {/* Book Details */}
          <div className="flex flex-col justify-center space-y-4">
            <div>
              <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                {book.genre}
              </span>
            </div>

            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {book.title}
            </h2>

            <p className="text-gray-500 dark:text-gray-400 text-sm">
              by {book.author}
            </p>

            {/* Star Rating */}
            <div className="flex items-center gap-2">
              <StarRatings
                rating={book.rating}
                starRatedColor="#f59e0b"
                numberOfStars={5}
                starDimension="20px"
                starSpacing="2px"
                name="rating"
              />
              <span className="text-sm text-gray-500 dark:text-gray-400">
                ({book.rating})
              </span>
            </div>

            <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
              {book.description}
            </p>

            <div className="flex items-center gap-4">
              <span className="text-2xl font-bold text-primary">
                ${book.price}
              </span>
              <span className="text-sm text-gray-400">
                Published: {book.publishYear}
              </span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <Button variant="primary" size="md" onClick={onOrder}>
                Order Now
              </Button>
              <Button
                variant="outline"
                size="md"
                onClick={() => onToggleWishlist && onToggleWishlist(book.id)}
                aria-label={isInWishlist ? "Remove from wishlist" : "Add to wishlist"}
              >
                {isInWishlist ? (
                  <span className="flex items-center gap-2">
                    <FaHeart className="text-red-500" /> In Wishlist
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <FaRegHeart /> Add to Wishlist
                  </span>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailModal;
