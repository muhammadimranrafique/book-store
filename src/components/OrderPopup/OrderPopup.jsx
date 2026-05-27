import React, { useState, useEffect } from "react";
import { IoCloseOutline } from "react-icons/io5";
import { FaCheckCircle } from "react-icons/fa";

const OrderPopup = ({ orderPopup, setOrderPopup }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    address: "",
    phone: "",
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  // Reset state when popup closes
  useEffect(() => {
    if (!orderPopup) {
      setTimeout(() => {
        setFormData({ name: "", email: "", address: "", phone: "" });
        setSubmitted(false);
        setErrors({});
      }, 300);
    }
  }, [orderPopup]);

  // Escape key handler
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape" && orderPopup) {
        setOrderPopup(false);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [orderPopup, setOrderPopup]);

  // Body scroll lock
  useEffect(() => {
    if (orderPopup) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
    return () => {
      document.body.style.overflow = "auto";
    };
  }, [orderPopup]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    // Clear error when user types
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.address.trim()) newErrors.address = "Address is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  };

  const handleOverlayClick = (e) => {
    if (e.target === e.currentTarget) {
      setOrderPopup(false);
    }
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-center justify-center transition-all duration-300 ${
        orderPopup
          ? "visible opacity-100"
          : "invisible opacity-0 pointer-events-none"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Order Book"
    >
      {/* Backdrop */}
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          orderPopup ? "opacity-100" : "opacity-0"
        }`}
        onClick={handleOverlayClick}
        aria-hidden="true"
      ></div>

      {/* Modal Card */}
      <div
        className={`relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl w-[90%] max-w-md p-6 sm:p-8 transition-all duration-300 ${
          orderPopup ? "scale-100 opacity-100" : "scale-95 opacity-0"
        }`}
      >
        {/* Close Button */}
        <button
          onClick={() => setOrderPopup(false)}
          className="absolute top-4 right-4 w-8 h-8 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center text-gray-500 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
          aria-label="Close order form"
        >
          <IoCloseOutline className="text-xl" />
        </button>

        {!submitted ? (
          <>
            {/* Header */}
            <div className="mb-6">
              <h2 className="text-xl font-bold text-dark dark:text-white">
                Order Your Book
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                Fill in your details to place an order
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Name */}
              <div>
                <label
                  htmlFor="order-name"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Full Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="order-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your full name"
                  className={`w-full rounded-lg border px-4 py-2.5 text-sm dark:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    errors.name
                      ? "border-red-400 dark:border-red-500"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                />
                {errors.name && (
                  <p className="text-xs text-red-500 mt-1">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="order-email"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="order-email"
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  className={`w-full rounded-lg border px-4 py-2.5 text-sm dark:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    errors.email
                      ? "border-red-400 dark:border-red-500"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                />
                {errors.email && (
                  <p className="text-xs text-red-500 mt-1">{errors.email}</p>
                )}
              </div>

              {/* Phone (optional) */}
              <div>
                <label
                  htmlFor="order-phone"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Phone Number
                </label>
                <input
                  id="order-phone"
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+1 (555) 000-0000"
                  className="w-full rounded-lg border border-gray-300 dark:border-gray-600 px-4 py-2.5 text-sm dark:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              {/* Address */}
              <div>
                <label
                  htmlFor="order-address"
                  className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
                >
                  Delivery Address <span className="text-red-500">*</span>
                </label>
                <input
                  id="order-address"
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  placeholder="Enter your delivery address"
                  className={`w-full rounded-lg border px-4 py-2.5 text-sm dark:bg-gray-800 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-primary/50 ${
                    errors.address
                      ? "border-red-400 dark:border-red-500"
                      : "border-gray-300 dark:border-gray-600"
                  }`}
                />
                {errors.address && (
                  <p className="text-xs text-red-500 mt-1">{errors.address}</p>
                )}
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-primary to-secondary text-white py-3 rounded-lg font-medium text-sm hover:shadow-lg hover:shadow-primary/25 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 mt-2"
              >
                Place Order
              </button>
            </form>
          </>
        ) : (
          /* Success State */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-4">
              <FaCheckCircle className="text-3xl text-green-500" />
            </div>
            <h3 className="text-lg font-bold text-dark dark:text-white mb-2">
              Order Placed Successfully!
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-6">
              Thank you for your order. We will send a confirmation to your email shortly.
            </p>
            <button
              onClick={() => setOrderPopup(false)}
              className="bg-gradient-to-r from-primary to-secondary text-white px-6 py-2.5 rounded-lg font-medium text-sm hover:shadow-lg transition-all duration-200"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default OrderPopup;
