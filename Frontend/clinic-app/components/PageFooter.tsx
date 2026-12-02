"use client";
import Link from "next/link";

function PageFooter() {
  return (
    <footer className="w-full text-center text-gray-700 bg-white border-t border-gray-200 p-6 mt-12">
      <div className="font-semibold text-gray-800 text-sm">
        © {new Date().getFullYear()} Clinic Appointment Booking System. All rights reserved.
      </div>
      <div className="flex justify-center gap-6 mt-3 text-sm">
        <Link href="/" className="text-gray-600 hover:text-orange-500 transition-colors">
          Home
        </Link>
        <Link href="/book" className="text-gray-600 hover:text-orange-500 transition-colors">
          Book Appointment
        </Link>
        <Link href="/search" className="text-gray-600 hover:text-orange-500 transition-colors">
          Doctors
        </Link>
        <Link href="/contact" className="text-gray-600 hover:text-orange-500 transition-colors">
          Contact Us
        </Link>
      </div>
      <p className="text-xs text-gray-500 mt-3">support@clinic.eg &nbsp;|&nbsp; Cairo, Egypt</p>
    </footer>
  );
}

export default PageFooter;
