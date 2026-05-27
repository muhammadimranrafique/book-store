import React, { createContext, useContext, useState, useEffect } from "react";
import books from "../data/books";

const WishlistContext = createContext();

export const WishlistProvider = ({ children }) => {
  const [wishlist, setWishlist] = useState(() => {
    try {
      const stored = JSON.parse(localStorage.getItem("wishlist") || "[]");
      const validIds = books.map((b) => b.id);
      return stored.filter((id) => validIds.includes(id));
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem("wishlist", JSON.stringify(wishlist));
  }, [wishlist]);

  const addToWishlist = (bookId) => {
    setWishlist((prev) => {
      if (prev.includes(bookId)) return prev;
      return [...prev, bookId];
    });
  };

  const removeFromWishlist = (bookId) => {
    setWishlist((prev) => prev.filter((id) => id !== bookId));
  };

  const isInWishlist = (bookId) => {
    return wishlist.includes(bookId);
  };

  const clearWishlist = () => {
    setWishlist([]);
  };

  return (
    <WishlistContext.Provider
      value={{
        wishlist,
        addToWishlist,
        removeFromWishlist,
        isInWishlist,
        clearWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
};

export const useWishlist = () => {
  const context = useContext(WishlistContext);
  if (!context) {
    throw new Error("useWishlist must be used within a WishlistProvider");
  }
  return context;
};

export default WishlistContext;
