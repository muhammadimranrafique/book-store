import React from "react";
import Slider from "react-slick";
import { FaQuoteLeft, FaStar } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

const testimonialData = [
  {
    id: 1,
    name: "Victor Anderson",
    role: "Avid Reader",
    text: "This bookstore has transformed my reading habits. The curated selections and personalized recommendations are outstanding. I discover new favorites every week!",
    initials: "VA",
    rating: 5,
    color: "from-primary to-blue-400",
  },
  {
    id: 2,
    name: "Satya Narayan",
    role: "Book Collector",
    text: "An incredible collection spanning every genre imaginable. The quality of service and the passion for literature truly sets this store apart from the rest.",
    initials: "SN",
    rating: 5,
    color: "from-secondary to-purple-400",
  },
  {
    id: 3,
    name: "Sarah Mitchell",
    role: "Literature Professor",
    text: "As an educator, I appreciate the depth of their academic and literary sections. Fast delivery and excellent condition every single time. Highly recommended!",
    initials: "SM",
    rating: 4,
    color: "from-accent to-orange-400",
  },
  {
    id: 4,
    name: "James Chen",
    role: "Science Enthusiast",
    text: "The science and technology section is phenomenal. I have found rare titles here that I could not locate anywhere else. The staff recommendations are spot on.",
    initials: "JC",
    rating: 5,
    color: "from-green-500 to-teal-400",
  },
];

const Testimonial = () => {
  const settings = {
    dots: true,
    arrows: false,
    infinite: true,
    speed: 600,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: true,
    pauseOnFocus: true,
    responsive: [
      {
        breakpoint: 10000,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          infinite: true,
        },
      },
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1,
          initialSlide: 1,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
        },
      },
    ],
  };

  return (
    <section className="py-16 bg-gray-50/50 dark:bg-gray-900/30">
      <div className="container">
        <div data-aos="fade-up" data-aos-duration="300">
          <SectionTitle
            subtitle="Testimonials"
            title="What Our Readers Say"
            description="Hear from our community of passionate readers who have found their next great read with us."
          />
        </div>

        <div
          data-aos="zoom-in"
          data-aos-duration="400"
          className="max-w-[800px] mx-auto"
        >
          <Slider {...settings}>
            {testimonialData.map((data) => (
              <div key={data.id} className="px-3 py-4">
                <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 p-6 sm:p-8 border border-gray-100 dark:border-gray-700 overflow-hidden group">
                  {/* Gradient accent top border */}
                  <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${data.color}`}></div>

                  {/* Quote icon */}
                  <div className={`absolute top-4 right-4 text-3xl opacity-10 group-hover:opacity-20 transition-opacity duration-300`}>
                    <FaQuoteLeft className="text-primary dark:text-secondary" />
                  </div>

                  {/* Star rating */}
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, index) => (
                      <FaStar
                        key={index}
                        className={`text-sm ${
                          index < data.rating
                            ? "text-yellow-400"
                            : "text-gray-300 dark:text-gray-600"
                        }`}
                      />
                    ))}
                  </div>

                  {/* Testimonial text */}
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-6 min-h-[80px]">
                    &ldquo;{data.text}&rdquo;
                  </p>

                  {/* Author section */}
                  <div className="flex items-center gap-3 pt-4 border-t border-gray-100 dark:border-gray-700">
                    {/* Avatar with initials */}
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${data.color} flex items-center justify-center text-white font-bold text-sm shadow-md`}>
                      {data.initials}
                    </div>
                    <div>
                      <h4 className="font-semibold text-dark dark:text-white text-sm">
                        {data.name}
                      </h4>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {data.role}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;
