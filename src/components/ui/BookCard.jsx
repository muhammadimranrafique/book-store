import React from "react";
import { FaStar, FaHeart, FaRegHeart, FaEye } from "react-icons/fa";

const BookCard = ({ book, onViewDetails, onToggleWishlist, isInWishlist }) => {
  const { title, author, rating, image } = book;

  return (
    <div className="group relative bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 ease-in-out">
      {/* Image Container */}
      <div className="relative overflow-hidden aspect-[3/4]">
        <img
          src={image}
          alt={`Cover of ${title} by ${author}`}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {/* Hover Overlay */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button
            onClick={() => onViewDetails && onViewDetails(book)}
            className="p-3 bg-white text-primary rounded-full hover:bg-primary hover:text-white transition-colors duration-200"
            aria-label={`View details for ${title}`}
          >
            <FaEye className="text-lg" />
          </button>
          <button
            onClick={() => onToggleWishlist && onToggleWishlist(book)}
            className="p-3 bg-white text-red-500 rounded-full hover:bg-red-500 hover:text-white transition-colors duration-200"
            aria-label={
              isInWishlist
                ? `Remove ${title} from wishlist`
                : `Add ${title} to wishlist`
            }
          >
            {isInWishlist ? (
              <FaHeart className="text-lg" />
            ) : (
              <FaRegHeart className="text-lg" />
            )}
          </button>
        </div>
      </div>

      {/* Card Content */}
      <div className="p-4">
        <h3 className="font-semibold text-dark dark:text-white text-sm line-clamp-1">
          {title}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
          {author}
        </p>
        <div className="flex items-center gap-1 mt-2">
          {Array.from({ length: 5 }, (_, i) => (
            <FaStar
              key={i}
              className={`text-xs ${
                i < Math.floor(rating)
                  ? "text-accent"
                  : "text-gray-300 dark:text-gray-600"
              }`}
            />
          ))}
          <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
            ({rating})
          </span>
        </div>
      </div>
    </div>
  );
};

export default BookCard;
