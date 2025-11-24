import Link from "next/link";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  MapPin,
  Phone,
  Mail,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#FFFFFF] text-gray-700 shadow-md">
      {/* Background with overlay similar to HeroSection */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-[#FFFFFF]/90 via-[#FFFFFF]/70 to-[#FFFFFF]/50 z-10"></div>
        <div className="absolute inset-0 bg-[#FFFFFF]/90 z-5"></div>
      </div>

      <div className="container relative z-20 mx-auto px-4 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Contact Info */}
          <div>
            {" "}
            <h4 className="text-xl font-semibold mb-6 text-primary">
              Contact Information
            </h4>
            <div className="space-y-4">
              {" "}
              <Link
                href="#"
                className="flex items-center gap-3 hover:text-primary group transition-colors"
              >
                <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <span>123 Healthcare Avenue, Paris.</span>
              </Link>{" "}
              <Link
                href="#"
                className="flex items-center gap-3 hover:text-primary group transition-colors"
              >
                <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Phone className="h-5 w-5 text-primary" />
                </div>
                <span>+33 123-4567</span>
              </Link>{" "}
              <Link
                href="#"
                className="flex items-center gap-3 hover:text-primary group transition-colors"
              >
                <div className="bg-primary/10 p-2 rounded-full group-hover:bg-primary/20 transition-colors">
                  <Mail className="h-5 w-5 text-primary" />
                </div>
                <span>info@healthcare.com</span>
              </Link>
            </div>{" "}
            <div className="flex gap-4 mt-6">
              {" "}
              <Link
                href="#"
                className="bg-primary/10 p-2 rounded-full hover:bg-primary/20 transition-colors"
              >
                <Facebook className="h-5 w-5 text-primary" />
              </Link>{" "}
              <Link
                href="#"
                className="bg-primary/10 p-2 rounded-full hover:bg-primary/20 transition-colors"
              >
                <Twitter className="h-5 w-5 text-primary" />
              </Link>{" "}
              <Link
                href="#"
                className="bg-primary/10 p-2 rounded-full hover:bg-primary/20 transition-colors"
              >
                <Linkedin className="h-5 w-5 text-primary" />
              </Link>
              <Link
                href="#"
                className="bg-primary/10 p-2 rounded-full hover:bg-primary/20 transition-colors"
              >
                <Instagram className="h-5 w-5 text-primary" />
              </Link>
            </div>
          </div>{" "}
          {/* About */}{" "}
          <div>
            {" "}
            <h4 className="text-xl font-semibold mb-6 text-primary">
              About Us
            </h4>
            <p className="text-gray-600 leading-relaxed">
              We are committed to providing exceptional healthcare services with
              compassion and expertise. Our team of specialists uses
              cutting-edge medical technology to ensure the best outcomes for
              all patients.
            </p>
          </div>
          {/* Links */}
          <div>
            {" "}
            <h4 className="text-xl font-semibold mb-6 text-primary">
              Quick Links
            </h4>{" "}
            <div className="flex flex-col space-y-3">
              {" "}
              <Link
                href="/"
                className="hover:text-primary transition-colors flex items-center"
              >
                <span className="text-primary mr-2">›</span> Home
              </Link>
              <Link
                href="/about"
                className="hover:text-primary transition-colors flex items-center"
              >
                {" "}
                <span className="text-primary mr-2">›</span> About
              </Link>{" "}
              <Link
                href="/departments"
                className="hover:text-primary transition-colors flex items-center"
              >
                <span className="text-primary mr-2">›</span> Departments
              </Link>
              <Link
                href="/doctors"
                className="hover:text-primary transition-colors flex items-center"
              >
                <span className="text-primary mr-2">›</span> Doctors
              </Link>
              <Link
                href="/contact"
                className="hover:text-primary transition-colors flex items-center"
              >
                <span className="text-primary mr-2">›</span> Contact Us
              </Link>
            </div>
          </div>{" "}
          {/* Newsletter */}
          <div>
            {" "}
            <h4 className="text-xl font-semibold mb-6 text-primary">
              Newsletter
            </h4>
            <div className="flex flex-col space-y-3">
              {" "}
              <Input
                placeholder="Enter email"
                className="bg-transparent border-gray-300 placeholder:text-gray-400 focus-visible:ring-primary"
              />
              <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
                Subscribe
              </Button>
            </div>
          </div>
        </div>{" "}
        <Separator className="my-8 bg-gray-200" />
        <div className="text-center text-sm text-gray-500">
          <p>&copy; {currentYear} All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
}
