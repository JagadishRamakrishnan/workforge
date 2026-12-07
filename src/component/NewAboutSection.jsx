

import React from "react";
import aboutImage from "../assets/about-space.webp";
const items = [
    {
        iconColor: "https://sel-resort-booking.vercel.app/icons/icon1-color.svg",
        iconWhite: "https://sel-resort-booking.vercel.app/icons/icon1-white.svg",
        label: "14 Spacious Oceanview Villas",
    },
    {
        iconColor: "https://sel-resort-booking.vercel.app/icons/icon2-color.svg",
        iconWhite: "https://sel-resort-booking.vercel.app/icons/icon2-white.svg",
        label: "3 Distinct Dining Venues",
    },
    {
        iconColor: "https://sel-resort-booking.vercel.app/icons/icon3-color.svg",
        iconWhite: "https://sel-resort-booking.vercel.app/icons/icon3-white.svg",
        label: "Coastal Nature Reserve",
    },
    {
        iconColor: "https://sel-resort-booking.vercel.app/icons/icon4-color.svg",
        iconWhite: "https://sel-resort-booking.vercel.app/icons/icon4-white.svg",
        label: "4 Cliffside Infinity Pools",
    },
];

export default function NewAboutSection() {
    return (
        <section
            className="bg-white h-auto">
            <div className="mx-auto px-4 sm:px-8">
                <div className="grid grid-cols-1 xl:grid-cols-[550px_1fr] gap-5 sm:gap-10 items-start">

                    {/* LEFT LARGE IMAGE */}
                    <div
                        data-aos="fade-right"
                        data-aos-delay="50"
                        className="overflow-hidden rounded-xl h-full">
                        <img
                            src={aboutImage}    
                            alt="Resort pool"
                            className="w-full xl:h-full lg:h-[50vh] md:h-[50vh] h-[50vh] object-cover"
                        />
                    </div>

                    {/* RIGHT CONTENT */}
                    <div className="relative text-black ">

                        {/* Subtitle */}
                        <div
                            data-aos="fade-up"
                            data-aos-delay="50"
                            className="flex items-center gap-4 mb-6">
                            <span className="w-12 h-px bg-[#eea159]" />

                            <span className="tracking-[0.3em] text-sm text-[#eea159]">
                                Our Story
                            </span>
                        </div>

                        {/* Heading */}
                        <h2
                            data-aos="fade-up"
                            data-aos-delay="100"
                            className="text-4xl lg:text-5xl font-semibold mb-8">
                           Designed to Strengthen Your Workspace
                        </h2>

                        {/* Description */}
                        <p
                            data-aos="fade-up"
                            data-aos-delay="150"
                            className="text-black leading-relaxed mb-5 md:text-lg">
                            WorkForge is a fully managed coworking space designed for startups, digital teams, and growing businesses. With premium infrastructure, high-speed internet, meeting rooms, and business support services, WorkForge provides everything needed to operate and scale efficiently.
                        </p>

                        {/* Bullet Points */}
                        <div className="flex md:flex-row items-center flex-col lg:gap-10 xl:gap-5 w-fit">

                            <div
                                data-aos="fade-up"
                                data-aos-delay="100"
                                className="w-full">
                                <ul className="space-y-4 text-black mb-10 md:text-lg">
                                    <li className="flex gap-3">
                                        <span>✦</span>
                                        <span>
                                            GST Registration Assistance
                                        </span>
                                    </li>

                                    <li className="flex gap-3">
                                        <span>✦</span>
                                        <span>
                                            PAN Application Assistance
                                        </span>
                                    </li>

                                    <li className="flex gap-3">
                                        <span>✦</span>
                                        <span>
                                            Business Address Solution
                                        </span>
                                    </li>

                                    <li className="flex gap-3">
                                        <span>✦</span>
                                        <span>
                                            Virtual Office Services
                                        </span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span>✦</span>
                                        <span>
                                           MCA Registration Support
                                        </span>
                                    </li>
                                    <li className="flex gap-3">
                                        <span>✦</span>
                                        <span>
                                            Documentation Assistance
                                        </span>
                                    </li>
                                </ul>

                                {/* Button + Icons */}
                                <div className="flex flex-col gap-10 items-start lg:w-[90%] w-full lg:h-[75%]">

                                    <a
                                        href="/properties"
                                        className="inline-block px-7 py-4 sm:py-3 w-full text-center sm:w-auto rounded-full border border-[#a3b7c2] tracking-widest text-xs hover:bg-[#1C1C1C] hover:text-white transition"
                                    >
                                        VIEW PROPERTIES
                                    </a>
                                </div>
                            </div>

                            {/* RIGHT BOTTOM IMAGE */}
                            <div data-aos="fade-left"
                                data-aos-delay="50" className="w-full h-full">

                                <div className="overflow-hidden rounded-xl h-[30vh] md:h-full">
                                    <img
                                        src={aboutImage}
                                        alt="Resort second view"
                                        className="w-full object-cover h-[30vh] lg:h-full md:h-full"
                                    />
                                </div>

                            </div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}