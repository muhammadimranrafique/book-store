import React from "react";
import Slider from "react-slick";
import books from "../../data/books";
import BookCard from "../ui/BookCard";
import SectionTitle from "../ui/SectionTitle";

const sliderSettings = {
  dots: true,
  arrows: true,
  infinite: true,
  speed: 500,
  slidesToShow: 4,
  slidesToScroll: 1,
  autoplay: true,
  autoplaySpeed: 3000,
  pauseOnHover: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 3,
      },
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 2,
      },
    },
    {
      breakpoint: 640,
      settings: {
        slidesToShow: 1,
        arrows: false,
      },
    },
  ],
};

const Books = ({ searchQuery, onViewDetails, onToggleWishlist, isInWishlist }) => {
  const filteredBooks = searchQuery
    ? books.filter(
        (book) =>
          book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
          book.author.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : books;

  return (
    <section className="py-16">
      <div className="container">
        <SectionTitle
          subtitle="Top Books for You"
          title="Popular Reads"
          description="Explore our handpicked selection of popular books loved by readers around the world."
        />

        <div className="book-slider">
          {filteredBooks.length > 0 ? (
            <Slider {...sliderSettings}>
              {filteredBooks.map((book) => (
                <div key={book.id} className="px-3">
                  <BookCard
                    book={book}
                    onViewDetails={onViewDetails}
                    onToggleWishlist={onToggleWishlist}
                    isInWishlist={isInWishlist ? isInWishlist(book.id) : false}
                  />
                </div>
              ))}
            </Slider>
          ) : (
            <p className="text-center text-gray-500 dark:text-gray-400 py-8">
              No books match your search.
            </p>
          )}
        </div>
      </div>
    </section>
  );
};

export default Books;
