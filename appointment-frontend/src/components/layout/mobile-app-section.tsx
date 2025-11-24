"use client";

import Image from "next/image";

const MobileAppSection = () => {
  return (
    <section className="py-20 bg-gray-900 text-white overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="space-y-6">
            <h2 className="text-4xl font-bold text-left leading-tight">
              Your health, in your hands.
            </h2>

            <p className="text-lg text-gray-400 leading-relaxed">
              Download the StethoCare app for the best experience. Manage
              appointments, get reminders, and access your health records on the
              go.
            </p>

            {/* App Store Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
                <Image
                  src="/google-play.svg"
                  alt="Get it on Google Play"
                  width={244}
                  height={148}
                  className="h-12 w-auto"
                />
              </div>
              <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
                <Image
                  src="/app-store-apple.svg"
                  alt="Download on the App Store"
                  width={244}
                  height={148}
                  className="h-12 w-auto"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default MobileAppSection;
