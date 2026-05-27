import React from "react";
import BooksStack from "../../assets/website/library.jpg";
import { FaBookOpen, FaShippingFast, FaCreditCard, FaGift } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

const features = [
  {
    icon: FaBookOpen,
    title: "Quality Books",
    subtitle: "Hand-curated collection of bestsellers and hidden gems from renowned publishers.",
    bgColor: "bg-violet-100 dark:bg-violet-900/30",
    iconColor: "text-violet-600 dark:text-violet-400",
  },
  {
    icon: FaShippingFast,
    title: "Fast Delivery",
    subtitle: "Free express shipping on orders above $50. Delivered within 2-3 business days.",
    bgColor: "bg-orange-100 dark:bg-orange-900/30",
    iconColor: "text-orange-600 dark:text-orange-400",
  },
  {
    icon: FaCreditCard,
    title: "Secure Payment",
    subtitle: "Multiple payment options with bank-level encryption for your safety.",
    bgColor: "bg-green-100 dark:bg-green-900/30",
    iconColor: "text-green-600 dark:text-green-400",
  },
  {
    icon: FaGift,
    title: "Gift Cards",
    subtitle: "Perfect for book lovers. Available in various denominations with custom messages.",
    bgColor: "bg-yellow-100 dark:bg-yellow-900/30",
    iconColor: "text-yellow-600 dark:text-yellow-400",
  },
];

const Banner = () => {
  return (
    <section className="py-16">
      <div className="container">
        <SectionTitle
          subtitle="Why Choose Us"
          title="Your Library, Delivered"
          description="Experience the joy of reading with our curated collection and seamless service."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 items-center">
          {/* Image section */}
          <div data-aos="fade-right">
            <img
              src={BooksStack}
              alt="Library collection"
              className="max-w-full h-auto rounded-2xl shadow-2xl ring-4 ring-primary/20 mx-auto"
            />
          </div>
          {/* Features section */}
          <div className="flex flex-col gap-5">
            {features.map((feature, index) => {
              const IconComponent = feature.icon;
              return (
                <div
                  key={index}
                  className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors duration-200"
                  data-aos="fade-left"
                  data-aos-delay={(index + 1) * 100}
                >
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-full ${feature.bgColor} flex items-center justify-center`}
                  >
                    <IconComponent className={`text-xl ${feature.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      {feature.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Banner;
