import React, { useState } from "react";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Services from "./components/Services/Services.jsx";
import Banner from "./components/Banner/Banner.jsx";
import AppStore from "./components/AppStore/AppStore.jsx";
import Testimonial from "./components/Testimonial/Testimonial.jsx";
import Footer from "./components/Footer/Footer.jsx";
import AOS from "aos";
import "aos/dist/aos.css";
import OrderPopup from "./components/OrderPopup/OrderPopup.jsx";
import Books from "./components/BooksSlider/Books.jsx";
import ScrollToTop from "./components/ui/ScrollToTop";
import { WishlistProvider, useWishlist } from "./context/WishlistContext";
import FeaturedBooks from "./components/FeaturedBooks/FeaturedBooks";
import BookDetailModal from "./components/BookDetail/BookDetailModal";
import Statistics from "./components/Statistics/Statistics";
import Newsletter from "./components/Newsletter/Newsletter";
import FAQ from "./components/FAQ/FAQ";

const AppContent = () => {
  const [orderPopup, setOrderPopup] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState(null);
  const { wishlist, addToWishlist, removeFromWishlist, isInWishlist } =
    useWishlist();

  const handleOrderPopup = () => {
    setOrderPopup(!orderPopup);
  };

  const handleViewDetails = (book) => {
    setSelectedBook(book);
  };

  const handleCloseDetail = () => {
    setSelectedBook(null);
  };

  const handleToggleWishlist = (book) => {
    const bookId = typeof book === "object" ? book.id : book;
    if (isInWishlist(bookId)) {
      removeFromWishlist(bookId);
    } else {
      addToWishlist(bookId);
    }
  };

  React.useEffect(() => {
    AOS.init({
      offset: 100,
      duration: 800,
      easing: "ease-in-sine",
      delay: 100,
    });
    AOS.refresh();
  }, []);

  return (
    <div className="bg-white dark:bg-gray-900 dark:text-white duration-200 pt-[70px]">
      <Navbar
        handleOrderPopup={handleOrderPopup}
        onSearchChange={setSearchQuery}
        wishlistCount={wishlist.length}
      />
      <Hero handleOrderPopup={handleOrderPopup} />
      <Statistics />
      <Services handleOrderPopup={handleOrderPopup} />
      <FeaturedBooks
        searchQuery={searchQuery}
        onViewDetails={handleViewDetails}
        onToggleWishlist={handleToggleWishlist}
        isInWishlist={isInWishlist}
      />
      <Banner />
      <Books
        searchQuery={searchQuery}
        onViewDetails={handleViewDetails}
        onToggleWishlist={handleToggleWishlist}
        isInWishlist={isInWishlist}
      />
      <AppStore />
      <Testimonial />
      <Newsletter />
      <FAQ />
      <Footer />
      <OrderPopup orderPopup={orderPopup} setOrderPopup={setOrderPopup} />
      {selectedBook && (
        <BookDetailModal
          book={selectedBook}
          onClose={handleCloseDetail}
          onOrder={handleOrderPopup}
          isInWishlist={isInWishlist(selectedBook.id)}
          onToggleWishlist={handleToggleWishlist}
        />
      )}
      <ScrollToTop />
    </div>
  );
};

const App = () => {
  return (
    <WishlistProvider>
      <AppContent />
    </WishlistProvider>
  );
};

export default App;
