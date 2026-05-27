import React, { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import SectionTitle from "../ui/SectionTitle";

const faqData = [
  {
    id: 1,
    question: "How do I place an order?",
    answer:
      "Simply browse our collection, add your favorite books to the cart, and proceed to checkout. You can pay securely using credit cards, debit cards, or other supported payment methods.",
  },
  {
    id: 2,
    question: "What is the delivery time?",
    answer:
      "Standard delivery takes 3-5 business days. Express delivery is available for 1-2 business days. Free shipping is offered on orders above $50.",
  },
  {
    id: 3,
    question: "Can I return or exchange a book?",
    answer:
      "Yes! We offer a 30-day return policy. If the book is in its original condition, you can return it for a full refund or exchange it for another title.",
  },
  {
    id: 4,
    question: "Do you offer gift cards?",
    answer:
      "Absolutely! We offer digital and physical gift cards in various denominations. They make a perfect gift for book lovers and never expire.",
  },
  {
    id: 5,
    question: "Are there any membership benefits?",
    answer:
      "Our membership program offers exclusive discounts, early access to new releases, free shipping on all orders, and personalized book recommendations.",
  },
  {
    id: 6,
    question: "Do you sell e-books or audiobooks?",
    answer:
      "Currently, we focus on physical books to provide the best reading experience. However, we are planning to add e-books and audiobooks to our catalog soon.",
  },
];

const FAQ = () => {
  const [openId, setOpenId] = useState(null);

  const handleToggle = (id) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="py-16" id="faq">
      <div className="container max-w-3xl mx-auto">
        <SectionTitle
          subtitle="Got Questions?"
          title="Frequently Asked Questions"
          description="Find answers to the most common questions about our bookstore."
        />

        <div className="space-y-3">
          {faqData.map((item) => (
            <div
              key={item.id}
              className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
              data-aos="fade-up"
              data-aos-delay={item.id * 50}
            >
              <button
                onClick={() => handleToggle(item.id)}
                className="w-full flex justify-between items-center p-4 cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors duration-200 text-left"
                aria-expanded={openId === item.id}
              >
                <span className="font-medium text-gray-800 dark:text-white pr-4">
                  {item.question}
                </span>
                <FaChevronDown
                  className={`text-sm text-gray-500 dark:text-gray-400 flex-shrink-0 transition-transform duration-300 ${
                    openId === item.id ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openId === item.id ? "max-h-96 pb-4" : "max-h-0"
                }`}
              >
                <p className="px-4 text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                  {item.answer}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
