"use client";

import Link from "next/link";
import dynamic from "next/dynamic";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const AuthButton = dynamic(
    () => import("@/components/features/auth/auth-button"),
    {
      ssr: false,
    }
  );

  return (
    <div className="container mx-auto">
      <div className="flex items-center justify-between py-4">
        <Link href="/" className="text-2xl font-bold">
          Health<span className="text-primary">Pulse</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link
            href="/consultation"
            className="text-sm hover:text-teal-600 transition-colors"
          >
            Consultation
          </Link>
          <Link
            href="/doctors"
            className="text-sm hover:text-teal-600 transition-colors"
          >
            Doctors
          </Link>
          <Button
            variant="ghost"
            className="text-sm hover:text-teal-600 hover:bg-teal-50"
          >
            Health Plans
          </Button>
          <Button
            variant="ghost"
            className="text-sm hover:text-teal-600 hover:bg-teal-50"
          >
            Medicine
          </Button>
          <Button
            variant="ghost"
            className="text-sm hover:text-teal-600 hover:bg-teal-50"
          >
            Diagnostics
          </Button>
          <Button
            variant="ghost"
            className="text-sm hover:text-teal-600 hover:bg-teal-50"
          >
            NGOs
          </Button>
        </nav>

        <div className="flex items-center gap-3">
          <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white">
            <Link href="/doctors">Appointment</Link>
          </Button>
          <AuthButton />
        </div>
      </div>
    </div>
  );
};

export default Navbar;
