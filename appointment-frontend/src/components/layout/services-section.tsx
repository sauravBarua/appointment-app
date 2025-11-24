"use client";

import { Calendar, FileText, Activity, Pill } from "lucide-react";

const ServicesSection = () => {
  const services = [
    {
      icon: Calendar,
      title: "Appointment Booking",
      description:
        "Find trusted doctors and book your appointments online, 24/7.",
    },
    {
      icon: FileText,
      title: "Online Prescriptions",
      description:
        "Get digital prescriptions and order refills from your local pharmacy.",
    },
    {
      icon: Activity,
      title: "Health Records",
      description:
        "Securely store and access your medical history and lab results anytime.",
    },
    {
      icon: Pill,
      title: "Pharmacy Network",
      description:
        "Find nearby pharmacies, compare prices, and arrange for pickup.",
    },
  ];

  return (
    <section className="py-20 bg-white" id="services">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-14 text-gray-900">
          One platform for all your needs
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="bg-gray-50 p-8 rounded-lg transition-all duration-300 hover:-translate-y-1 hover:bg-teal-50 hover:shadow-lg"
              >
                {/* Icon */}
                <div className="mb-4">
                  <IconComponent className="w-8 h-8 text-teal-600" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold mb-2 text-gray-900">
                  {service.title}
                </h3>

                {/* Description */}
                <p className="text-gray-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
