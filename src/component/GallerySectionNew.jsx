import React, { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Navigate, useNavigate } from "react-router-dom";
import heroImage1 from "../assets/h1.webp";
import heroImage2 from "../assets/h2.webp";
gsap.registerPlugin(ScrollTrigger);
const galleryData = {
  background: "#758dc2",
  mainZoomImage:
    heroImage1,
  gridImages: {
    top: [
      heroImage2,
      heroImage1,
    ],
    middle: [
      heroImage1,
      heroImage2,
    ],
    bottom:
      heroImage1,
  },
  textContent: {
    title: "Reserve Your Seat at WorkForge",
    description:
      "Limited dedicated seats available for freelancers, entrepreneurs, founders, and growing teams.",
    cta: "Reserve Your Seat  ↗",
    video:
      "https://www.workforge.in/gallery/video/workforge-overview.webm",
  },
};
const GallerySectionNew = () => {
  const navigate = useNavigate();
  const mainContainer = useRef(null);
  const zoomImage = useRef(null);
  const textContent = useRef(null);
  const gridWrapper = useRef(null);
  const galleryHeading = useRef(null); // New Ref for the heading

  useLayoutEffect(() => {
    let ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: mainContainer.current,
          start: "top top",
          end: "+=150%",
          scrub: 1,
          pin: true,
          pinSpacing: true,
        },
      });

      tl.to(galleryHeading.current, { 
          opacity: 0, 
          y: -50, 
          duration: 0.5 
        }, 0) // Fade out heading immediately
        .to(gridWrapper.current, { scale: 1.1, duration: 2 }, 0)
        .to(".peripheral-img", { opacity: 0, scale: 0.8, duration: 1 }, 0)
        .to(zoomImage.current, {
            width: "100vw",
            height: "100vh",
            maxWidth: "none",
            maxHeight: "none",
            borderRadius: "0px",
            duration: 2,
            ease: "power2.inOut",
          }, 0)
        .to(textContent.current, { opacity: 1, y: 0, duration: 1 }, "-=1");
    }, mainContainer);
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-transparent">
      <section
        ref={mainContainer}
        className="relative h-screen w-full overflow-hidden z-10 flex items-center justify-center"
        style={{ backgroundColor: galleryData.background }}
      >
        {/* NEW: PRE-GRID HEADING */}
        <div 
          ref={galleryHeading} 
          className="absolute top-[45%] md:top-[45%] z-20 text-center w-full"
        >
          <h2 className="text-white/40 text-sm md:text-base uppercase tracking-[0.3em] font-medium mb-2">
            Experience
          </h2>
          <h3 className="text-white text-4xl md:text-6xl">
            Our Work Froge Gallery
          </h3>
        </div>

        {/* THE GRID SYSTEM */}
        <div
          ref={gridWrapper}
          className="relative w-full max-w-[1440px] px-4 md:px-10 flex flex-col gap-3 md:gap-6"
        >
          {/* Top Row */}
          <div className="flex justify-center gap-3 md:gap-6 items-end h-[20vh] md:h-[27vh]">
            <img src={galleryData.gridImages.top[0]} className="peripheral-img w-[40%] h-full object-cover rounded-md shadow-lg" alt="" />
            <img src={galleryData.gridImages.top[1]} className="peripheral-img w-[30%] h-[90%] object-cover rounded-md shadow-lg" alt="" />
          </div>

          {/* Middle Row */}
          <div className="flex justify-center gap-3 md:gap-6 items-center h-[25vh] md:h-[30vh]">
            <img src={galleryData.gridImages.middle[0]} className="peripheral-img w-[20%] h-[90%] object-cover rounded-md shadow-lg" alt="" />
            <div className="relative z-20 shrink-0 overflow-hidden">
              <img
                ref={zoomImage}
                src={galleryData.mainZoomImage}
                className="w-[55vw] md:w-[45vw] h-[25vh] md:h-[35vh] object-cover rounded-xl md:rounded-2xl shadow-2xl"
                alt="Main"
              />
            </div>
            <img src={galleryData.gridImages.middle[1]} className="peripheral-img w-[20%] h-[90%] object-cover rounded-md shadow-lg" alt="" />
          </div>

          {/* Bottom Row */}
          <div className="flex justify-center h-[20vh] md:h-[30vh]">
            <img src={galleryData.gridImages.bottom} className="peripheral-img w-[50%] h-full object-cover rounded-md shadow-lg" alt="" />
          </div>
        </div>

        {/* OVERLAY CONTENT (Fades in after zoom) */}
        <div
          ref={textContent}
          className="absolute inset-0 z-30 bg-black/20 flex flex-col md:flex-row items-center justify-center md:justify-between px-[5%] md:px-[8%] opacity-0 translate-y-10 pointer-events-none"
          style={{ backdropFilter: "blur(1.5px)" }}
        >
          {/* Text Content */}
          <div className="order-2 md:order-1 flex flex-col items-center md:items-start max-w-2xl text-center md:text-left px-4">
            <h1 className="text-[#eceff7] text-3xl md:text-5xl lg:text-7xl font-bold mb-4 leading-tight">
              {galleryData.textContent.title}
            </h1>   
            <p className="text-white/80 max-w-md md:max-w-xl text-sm md:text-lg mb-6 md:mb-8 leading-relaxed">
              {galleryData.textContent.description}
            </p>
            <button onClick={() => navigate("/gallery")} className="text-white border-b border-white w-fit text-lg md:text-xl pb-1 pointer-events-auto transition-all hover:text-white/70">
              {galleryData.textContent.cta}
            </button>
          </div>

          {/* Windows Mobile Style Grid */}
          <div className="order-1 md:order-2 w-48 h-48 md:w-72 md:h-72 grid grid-cols-2 grid-rows-2 gap-2 md:gap-3 pointer-events-auto mt-8 md:mt-0">

            <div className="col-span-1 row-span-1 bg-[#758dc2] overflow-hidden rounded-md relative shadow-lg">

              <LiveTile images={galleryData.gridImages.top} />

            </div>

            <div className="col-span-1 row-span-1 bg-[#c5a47c] overflow-hidden rounded-md relative shadow-lg">

              <LiveTile images={galleryData.gridImages.middle} />

            </div>

            <div className="col-span-2 row-span-1 bg-black/40 overflow-hidden rounded-md relative ">

              <video

                autoPlay

                muted

                loop

                onClick={() => navigate("/gallery")}

                className="w-full h-full object-cover cursor-pointer"

              >

                <source src={galleryData.textContent.video} type="video/mp4" />

              </video>

              <div
                onClick={() => {
                  navigate("/gallery");
                }}
                className="cursor-pointer absolute bottom-2 left-2 text-[10px] uppercase tracking-widest text-white hover:text-white/60 font-bold"
              >

                Live Preview
                </div>
                </div>
          </div>
        </div>
      </section>

      {/* <section className="h-screen bg-transparent"></section> */}
    </div>
  );
};

const LiveTile = ({ images }) => {
  const [index, setIndex] = React.useState(() =>
    Math.floor(Math.random() * images.length)
  ); // random start
  const tileRef = useRef(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    // Randomize initial delay so multiple tiles don't animate together
    const initialDelay = Math.random() * 4000;

    const timer = setTimeout(() => {
      const interval = setInterval(() => {
        setIndex((prev) => {
          const nextIndex = (prev + 1) % images.length;

          gsap.to(tileRef.current, {
            rotationX: -90,
            duration: 0.4,
            onComplete: () => {
              gsap.fromTo(
                tileRef.current,
                { rotationX: 90 },
                { rotationX: 0, duration: 0.4 }
              );
            },
          });

          return nextIndex;
        });
      }, 4000);

      return () => clearInterval(interval);
    }, initialDelay);

    return () => clearTimeout(timer);
  }, [images.length]);

  return (
    <div ref={tileRef} className="w-full h-full perspective-1000">
      <img
        src={images[index]}
        className="w-full h-full object-cover cursor-pointer"
        alt="Update"
        onClick={() => navigate("/gallery")}
      />
    </div>
  );
};

export default GallerySectionNew;
