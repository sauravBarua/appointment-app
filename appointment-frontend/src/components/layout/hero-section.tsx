"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
// import { Button } from "@/components/ui/button";

export function HeroSection() {
  const slides = [
    {
      title: "Your Trusted Health Partner",
      subtitle: "Quality Healthcare Made Simple",
      description:
        "Experience personalized healthcare with our expert team of doctors and cutting-edge medical technology. We're here to support your health journey every step.",
    },
    {
      title: "Expert Care When You Need It",
      subtitle: "Professional Medical Excellence",
      description:
        "Access top-rated specialists and comprehensive medical services. Our state-of-the-art facilities and compassionate approach ensure you receive the best possible care.",
    },
    {
      title: "Healthcare Designed Around You",
      subtitle: "Patient-Centered Approach",
      description:
        "From routine check-ups to specialized treatments, we provide complete healthcare solutions tailored to your individual needs and lifestyle.",
    },
  ];

  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      // Generate random index
      let randomIndex;
      do {
        randomIndex = Math.floor(Math.random() * slides.length);
      } while (randomIndex === currentSlide && slides.length > 1); // Ensure different slide

      setCurrentSlide(randomIndex);
    }, 3000); // Change every 3 seconds

    return () => clearInterval(interval);
  }, [currentSlide, slides.length]);

  return (
    <div className="relative min-h-[30vh] flex items-center">
      {/* Background with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600/70 via-teal-500/40 to-transparent z-10"></div>
        <Image
          src="/images/hero-bg.jpg"
          alt="Healthcare Professional Background"
          fill
          className="object-cover object-center"
          priority
          quality={90}
        />
      </div>
      <div className="relative z-20 w-full py-12 md:py-16 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl text-white text-left">
            {/* Subtitle badge */}
            <div className="mb-3">
              <span className="inline-block bg-primary/20 text-primary font-semibold px-4 py-1 rounded-full tracking-wider text-sm">
                {slides[currentSlide].subtitle}
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {slides[currentSlide].title}
            </h1>

            {/* Description */}
            <p className="text-lg mb-8 max-w-2xl opacity-90">
              {slides[currentSlide].description}
            </p>

            {/* CTA buttons */}
            {/* <div className="flex flex-wrap gap-4">
              <Button
                className="rounded-md px-8 py-6 bg-teal-600 hover:bg-teal-700 text-white font-medium"
                size="lg"
              >
                Book Appointment
              </Button>
              <Button
                className="rounded-md px-8 py-6 bg-teal-500 hover:bg-teal-600 text-white font-medium"
                size="lg"
                variant="outline"
              >
                Our Services
              </Button>
            </div> */}
          </div>
        </div>

        {/* Floating stats banner - Only visible on larger screens */}
        <div className="hidden lg:block absolute -bottom-22 left-1/2 transform -translate-x-1/2 w-full max-w-5xl">
          <div className="bg-white rounded-lg shadow-xl grid grid-cols-3 divide-x divide-gray-100">
            {[
              {
                icon: (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M16 22h4a2 2 0 0 0 2-2v-1a5 5 0 0 0-5-5h-1"></path>
                    <path d="M12 22a3 3 0 0 0 3-3V8a5 5 0 0 0-9-3"></path>
                    <circle cx="8" cy="7" r="2"></circle>
                    <circle cx="16" cy="15" r="2"></circle>
                  </svg>
                ),
                title: "Qualified Doctors",
                value: "25+",
              },
              {
                icon: (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <path d="M19 8.71h0a5 5 0 0 0-7-7L3.71 10 3 15l5-1 8.89-8.89c.78-.78.78-2.05 0-2.83"></path>
                    <path d="M7 15h9.5a3.5 3.5 0 0 0 0-7h-.5"></path>
                    <path d="M13 19h6"></path>
                  </svg>
                ),
                title: "Years Experience",
                value: "15+",
              },
              {
                icon: (
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="text-primary"
                  >
                    <circle cx="12" cy="12" r="10"></circle>
                    <polyline points="12 6 12 12 16 10"></polyline>
                  </svg>
                ),
                title: "Open Hours",
                value: "24/7",
              },
            ].map((stat, index) => (
              <div key={index} className="p-6 text-center">
                <div className="inline-flex items-center justify-center w-12 h-12 mb-4 bg-primary/10 rounded-full">
                  {stat.icon}
                </div>
                <h3 className="text-3xl font-bold text-gray-900">
                  {stat.value}
                </h3>
                <p className="text-sm font-medium text-gray-500">
                  {stat.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
