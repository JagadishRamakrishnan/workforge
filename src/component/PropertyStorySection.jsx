import { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade } from "swiper/modules";
import { Home, Utensils, Sparkles } from "lucide-react";
import aboutImage from "../assets/about-space.webp";
import "swiper/css";
import "swiper/css/effect-fade";

/* ---------------- ICON MAP ---------------- */
const iconMap = {
  Home,
  Utensils,
  Sparkles,
};

/* ---------------- DATA ---------------- */
const data = {
  sectionLabel: "Build your brand, the smart way",
  title: [
    "Build Your Business Presence Without the Overhead",
  ],
  rightDescription:
    "WorkForge offers reliable virtual office space in Coimbatore, helping businesses register, operate, and grow with ease.",
  cta: "Explore",
  slides: [
    {
      title: "Signature Collections",
      description:
        "Thoughtfully designed pieces that balance elegance, character, and enduring beauty.",
      icon: "Home",
      leftImage:
        aboutImage,
      rightImage:
        aboutImage
    },
  ],
};

const useScrollScale = () => {
  const ref = useRef(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleScroll = () => {
      if (!ref.current) return;

      const rect = ref.current.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      const progress = 1 - rect.top / windowHeight;
      const clamped = Math.min(Math.max(progress, 0), 1);

      setScale(1 + clamped * 0.12); // max scale 1.12
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return { ref, scale };
};

/* ---------------- COMPONENT ---------------- */
const PropertyStorySection = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const leftImageSwiperRef = useRef(null);
  const rightImageSwiperRef = useRef(null);
  const cardSwiperRef = useRef(null);

  const { ref: leftRef, scale: leftScale } = useScrollScale();
  const { ref: rightRef, scale: rightScale } = useScrollScale();

  return (
    <section className="w-full bg-white py-24">
      <div className="mx-auto max-w-7xl px-6 grid grid-cols-1 lg:grid-cols-2 gap-15 items-start">
        {/* LEFT CONTENT */}
        <div>
          <p className="text-sm text-gray-500 mb-4">{data.sectionLabel}</p>

          <h2 className="text-4xl font-bold leading-snug max-w-lg">
            {data.title.map((line, i) => (
              <span key={i}>
                {line}
                <br />
              </span>
            ))}
          </h2>

          {/* LEFT IMAGE */}
          <div
            ref={leftRef}
            className="mt-10 relative overflow-hidden rounded-3xl"
          >
            <Swiper
              modules={[EffectFade]}
              effect="fade"
              allowTouchMove={false}
              onSwiper={(swiper) => (leftImageSwiperRef.current = swiper)}
            >
              {data.slides.map((slide, i) => (
                <SwiperSlide key={i}>
                  <img
                    src={slide.leftImage}
                    alt=""
                    style={{ transform: `scale(${leftScale})` }}
                    className="w-full md:h-[620px] h-[40vh] object-cover transition-transform duration-500 ease-out"
                  />
                </SwiperSlide>
              ))}
            </Swiper>

            {/* FLOATING CARD */}
            <div className="absolute bottom-5 left-6 right-6">
              <Swiper
                modules={[Autoplay, EffectFade]}
                effect="fade"
                loop
                autoplay={{ delay: 4000, disableOnInteraction: false }}
                onSwiper={(swiper) => (cardSwiperRef.current = swiper)}
                onSlideChange={(swiper) => {
                  const index = swiper.realIndex;
                  setActiveIndex(index);
                  leftImageSwiperRef.current?.slideToLoop(index);
                  rightImageSwiperRef.current?.slideToLoop(index);
                }}
              >
                {data.slides.map((slide, i) => {
                  const Icon = iconMap[slide.icon];
                  return (
                    <SwiperSlide key={i}>
                      <div className="bg-white rounded-2xl shadow-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                          <div className="w-9 h-9 rounded-lg border border-gray-300 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-gray-600" />
                          </div>

                          <div className="flex gap-2">
                            {data.slides.map((_, idx) => (
                              <button
                                key={idx}
                                onClick={() =>
                                  cardSwiperRef.current?.slideToLoop(idx)
                                }
                                className={`w-2 h-2 rounded-full transition ${
                                  idx === activeIndex
                                    ? "bg-gray-700"
                                    : "bg-gray-300"
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <h4 className="font-semibold text-lg mb-2">
                          {slide.title}
                        </h4>
                        <p className="text-sm text-gray-500">
                          {slide.description}
                        </p>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div>
          <div ref={rightRef} className="overflow-hidden rounded-3xl">
            <Swiper
              modules={[EffectFade]}
              effect="fade"
              allowTouchMove={false}
              onSwiper={(swiper) => (rightImageSwiperRef.current = swiper)}
            >
              {data.slides.map((slide, i) => (
                <SwiperSlide key={i}>
                  <img
                    src={slide.rightImage}
                    alt=""
                    style={{ transform: `scale(${rightScale})` }}
                    className="w-full md:h-[620px] h-[40vh] object-cover transition-transform duration-500 ease-out"
                  />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <p className="mt-6 text-sm text-gray-500 max-w-lg">
            {data.rightDescription}
          </p>

          <button className="mt-6 inline-flex items-center rounded-lg bg-black px-5 py-3 text-sm font-medium text-white hover:bg-gray-900 transition">
            {data.cta}
          </button>
        </div>
      </div>
    </section>
  );
};

export default PropertyStorySection;
