import React, { useState, useEffect, useRef } from "react";
import { FaBook, FaUsers, FaPenNib, FaLayerGroup } from "react-icons/fa";

const statsData = [
  { icon: FaBook, target: 10000, label: "Books Available" },
  { icon: FaUsers, target: 5000, label: "Happy Readers" },
  { icon: FaPenNib, target: 1000, label: "Authors" },
  { icon: FaLayerGroup, target: 50, label: "Categories" },
];

const CountUp = ({ target, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const startTime = Date.now();
          const animate = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.floor(eased * target));
            if (progress < 1) {
              requestAnimationFrame(animate);
            } else {
              setCount(target);
            }
          };
          requestAnimationFrame(animate);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <span ref={ref} className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
      {count.toLocaleString()}+
    </span>
  );
};

const Statistics = () => {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-800/50" data-aos="fade-up">
      <div className="container">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {statsData.map((stat, index) => {
            const IconComponent = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-6 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow duration-300"
              >
                <IconComponent className="text-4xl text-primary mx-auto mb-3" />
                <CountUp target={stat.target} />
                <p className="text-gray-500 dark:text-gray-400 text-sm mt-2">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
