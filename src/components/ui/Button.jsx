import React from "react";

const variantStyles = {
  primary:
    "bg-gradient-to-r from-primary to-secondary text-white hover:from-primary-dark hover:to-primary shadow-md hover:shadow-lg",
  secondary:
    "bg-secondary text-white hover:bg-secondary/90 shadow-md hover:shadow-lg",
  outline:
    "border-2 border-primary text-primary hover:bg-primary hover:text-white dark:border-secondary dark:text-secondary dark:hover:bg-secondary dark:hover:text-white",
  ghost:
    "text-primary hover:bg-primary/10 dark:text-secondary dark:hover:bg-secondary/10",
};

const sizeStyles = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-5 py-2.5 text-base",
  lg: "px-7 py-3.5 text-lg",
};

const Button = ({
  children,
  variant = "primary",
  size = "md",
  className = "",
  "aria-label": ariaLabel,
  ...props
}) => {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium rounded-lg transition-all duration-300 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50 disabled:cursor-not-allowed ${variantStyles[variant]} ${sizeStyles[size]} ${className}`}
      aria-label={ariaLabel}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
