import React, { useState } from "react";
import { FaCheck } from "react-icons/fa";

const Newsletter = () => {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="py-16">
      <div className="container">
        <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl mx-0 sm:mx-4 py-12 px-6 sm:px-12 text-white">
          {submitted ? (
            <div className="text-center space-y-4" data-aos="fade-up">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto">
                <FaCheck className="text-3xl text-white" />
              </div>
              <h3 className="text-2xl font-bold">Thank you for subscribing!</h3>
              <p className="text-white/80">
                You will receive the latest updates and offers in your inbox.
              </p>
            </div>
          ) : (
            <div className="text-center space-y-4" data-aos="fade-up">
              <h3 className="text-2xl sm:text-3xl font-bold">Stay Updated</h3>
              <p className="text-white/80 max-w-md mx-auto">
                Subscribe to our newsletter for the latest book releases, exclusive deals, and reading recommendations.
              </p>
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6 max-w-lg mx-auto"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full sm:flex-1 bg-white/20 placeholder-white/70 text-white border border-white/30 rounded-full px-5 py-3 focus:outline-none focus:ring-2 focus:ring-white/50"
                  aria-label="Email address"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto bg-white text-primary font-semibold rounded-full px-8 py-3 hover:bg-gray-100 transition-colors duration-200"
                >
                  Subscribe
                </button>
              </form>
              {error && (
                <p className="text-white/90 text-sm mt-2">{error}</p>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Newsletter;
