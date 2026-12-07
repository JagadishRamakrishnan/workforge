import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import heroImage1 from "../assets/h1.webp";
import heroImage2 from "../assets/h2.webp";
import { CheckCircle } from "lucide-react";

const slides = [
  {
    id: 1,
    title: "WorkForge",
    description: "WorkForge is a fully managed coworking space designed for startups, digital teams, and growing businesses. With premium infrastructure, high-speed internet, meeting rooms, and business support services, WorkForge provides everything needed to operate and scale efficiently.",
    imageUrl: heroImage1,
    searchTitle: "Explore Properties",
  },
  {
    id: 2,
    title: "WorkForge",
      description: "To become India's most trusted partner for transforming commercial buildings into thriving, fully managed coworking ecosystems—where property owners enjoy stable, risk-free returns and businesses find inspiring spaces to grow.",
      imageUrl: heroImage2,
    searchTitle: "Discover Luxury",
  },
];

function HeroBanner() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (slides.length < 2) return;

    const interval = window.setInterval(() => {
      setActive((current) => (current + 1) % slides.length);
    }, 10000);

    return () => window.clearInterval(interval);
  }, []);

  const currentSlide = slides[active];

  return (
    <div className="relative flex h-screen w-full flex-col-reverse items-center justify-center overflow-hidden">

      {/* Background Slider */}
      <AnimatePresence mode="sync">
        {currentSlide && (
          <motion.div
            key={currentSlide.id}
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: `url('${currentSlide.imageUrl}')`,
            }}
            initial={{ opacity: 0, scale: 1.08 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{
              opacity: { duration: 1 },
              scale: { duration: 6, ease: "linear" },
            }}
          />
        )}
      </AnimatePresence>

      {/* Background Overlay */}
      <div className="absolute inset-0 z-[1] bg-black/30" />

      {/* Right Side Content */}
      <div className="md:absolute inset-y-0 right-0 z-20 flex md:w-[40%] lg:w-1/3 items-end justify-center bg-black/50 md:p-6 p-5 w-[90%] rounded-2xl md:rounded-none backdrop-blur-xs">

        <div className="w-full max-w-sm text-white">

          {/* Carousel Progress */}
          <div className="mt-10 w-full max-w-md">

            <div className="h-[2px] w-full overflow-hidden bg-white/30">
              <motion.div
                key={active}
                className="h-full w-full origin-left bg-[#fff4ad]"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: 10,
                  ease: "linear",
                }}
              />
            </div>

            <div className="mt-4 flex justify-end text-white">
              <span className="text-sm font-semibold">
                {String(active + 1).padStart(2, "0")}
              </span>
            </div>

          </div>

          {/* Heading */}
          <h2 className="head-text md:mb-6 mb-3 text-2xl md:text-3xl md:font-semibold">
            Everything you need to get started — under one roof.
          </h2>

          {/* List Instead of Form */}
          <ul className="md:space-y-5 space-y-3">

            <li className="">
              <CheckCircle size={20} className="inline-block mr-2" />
              <span className="text-base">
                GST Registration Assistance
              </span>
            </li>
            <li className="">
              <CheckCircle size={20} className="inline-block mr-2" />
              <span className="text-base">
                PAN Application Assistance
              </span>
            </li>
            <li className="">
              <CheckCircle size={20} className="inline-block mr-2" />
              <span className="text-base">
                Business Address Solution
              </span>
            </li>
            <li className="">
              <CheckCircle size={20} className="inline-block mr-2" />
              <span className="text-base">
                Virtual Office Services
              </span>
            </li>
            <li className="">
              <CheckCircle size={20} className="inline-block mr-2" />
              <span className="text-base">
                MCA Registration Support
              </span>
            </li>
            <li className="">
              <CheckCircle size={20} className="inline-block mr-2" />
              <span className="text-base">
                Documentation Assistance
              </span>
            </li>

          </ul>

          {/* Explore Button */}
          <a
            href="/properties"
            className="mt-6 flex w-full cursor-pointer items-center justify-center rounded-full bg-white py-2 text-lg text-black transition hover:bg-white/80"
          >
            Book a tour →
          </a>

        </div>
      </div>

      {/* Left Side Animated Content */}
      <div className="relative z-10 flex h-screen w-full flex-col items-start md:justify-end md:pb-28 md:ps-10 p-5">

        <AnimatePresence mode="wait">
          {currentSlide && (
            <motion.div
              key={currentSlide.id}
              className="w-full md:w-1/2"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30 }}
              transition={{
                duration: 0.7,
                ease: "easeInOut",
              }}
            >
              <h1 className="head-text w-full text-3xl font-bold text-[#fff4ad] sm:text-4xl lg:text-6xl xl:text-8xl">
                {currentSlide.title}
              </h1>

              <p className="head-text mt-4 w-full text-lg text-[#fff4ad] sm:text-xl">
                {currentSlide.description}
              </p>
            </motion.div>
          )}
        </AnimatePresence>

      </div>

    </div>
  );
}

export default HeroBanner;