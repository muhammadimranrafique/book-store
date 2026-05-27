import React from "react";
import AppStoreImg from "../../assets/app_store.png";
import PlayStoreImg from "../../assets/play_store.png";

const AppStore = () => {
  return (
    <section className="py-16 relative overflow-hidden">
      {/* Background with gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary-dark to-secondary opacity-95"></div>

      {/* Decorative floating elements */}
      <div className="absolute top-10 left-10 text-4xl opacity-20 animate-bounce" aria-hidden="true">
        📚
      </div>
      <div className="absolute bottom-10 right-10 text-4xl opacity-20 animate-pulse" aria-hidden="true">
        📖
      </div>
      <div className="absolute top-1/2 left-1/4 text-2xl opacity-10 animate-spin-slow" aria-hidden="true">
        ✨
      </div>
      <div className="absolute bottom-1/4 right-1/3 text-3xl opacity-15 animate-bounce" style={{ animationDelay: "0.5s" }} aria-hidden="true">
        📕
      </div>

      {/* Content */}
      <div className="container relative z-10">
        <div
          data-aos="fade-up"
          data-aos-duration="400"
          className="max-w-2xl mx-auto text-center space-y-6"
        >
          <h2 className="text-3xl sm:text-4xl font-bold text-white leading-tight">
            Your Library, Always
            <br />
            <span className="text-white/80">In Your Pocket</span>
          </h2>
          <p className="text-white/70 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Download our app and access thousands of books anytime, anywhere. Read offline, sync your progress, and discover new titles curated just for you.
          </p>

          {/* Feature highlights */}
          <div className="flex flex-wrap justify-center gap-4 text-white/80 text-xs sm:text-sm">
            <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <span aria-hidden="true">📱</span> Read Offline
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <span aria-hidden="true">🔄</span> Sync Progress
            </span>
            <span className="flex items-center gap-1.5 bg-white/10 backdrop-blur-sm px-3 py-1.5 rounded-full">
              <span aria-hidden="true">🎧</span> Audiobooks
            </span>
          </div>

          {/* Store buttons */}
          <div className="flex flex-wrap justify-center items-center gap-4 pt-4">
            <a
              href="#"
              className="transform hover:scale-105 transition-transform duration-300"
              aria-label="Download from Google Play Store"
            >
              <img
                src={PlayStoreImg}
                alt="Get it on Google Play"
                className="h-12 sm:h-14 w-auto"
              />
            </a>
            <a
              href="#"
              className="transform hover:scale-105 transition-transform duration-300"
              aria-label="Download from Apple App Store"
            >
              <img
                src={AppStoreImg}
                alt="Download on the App Store"
                className="h-12 sm:h-14 w-auto"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AppStore;
