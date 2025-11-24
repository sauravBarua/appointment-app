"use client";

import { Search, CalendarCheck, FileText } from "lucide-react";

const HowItWorksSection = () => {
  const steps = [
    {
      number: "1",
      icon: Search,
      title: "Search & Find",
      description:
        "Search for a doctor, clinic, or pharmacy and filter by location and insurance.",
    },
    {
      number: "2",
      icon: CalendarCheck,
      title: "Book an Appointment",
      description:
        "View real-time availability and book your in-person appointment instantly.",
    },
    {
      number: "3",
      icon: FileText,
      title: "Manage Your Health",
      description:
        "Access your prescriptions, health records, and follow-up care all in one place.",
    },
  ];

  return (
    <section className="pt-46 pb-20 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14 text-gray-900">
          Healthcare in 3 simple steps
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
          {/* Connecting Line - Hidden on mobile */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>

          {steps.map((step) => {
            const IconComponent = step.icon;
            return (
              <div
                key={step.number}
                className="bg-white p-8 rounded-lg border border-gray-200 text-center relative z-10 hover:shadow-lg transition-shadow duration-300"
              >
                {/* Step Number */}
                <div className="absolute -top-5 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-teal-600 text-white rounded-full flex items-center justify-center font-bold text-sm border-4 border-gray-50">
                  {step.number}
                </div>

                {/* Icon */}
                <div className="mb-6 mt-6">
                  <IconComponent className="w-10 h-10 text-teal-600 mx-auto" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-3 text-gray-900">
                  {step.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
