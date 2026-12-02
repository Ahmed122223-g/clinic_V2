'use client';

import Map from './Map';
import ContactForm from './ContactForm';

export default function GetInTouch() {
  return (
    <section id="contact" className="w-full py-16 px-4 md:px-8 bg-gray-50">
      <div className="container mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-orange-500 font-bold uppercase tracking-wider text-sm">Direct Communication</span>
          <h2 className="text-3xl font-extrabold text-gray-900 mt-2">
            Get in Touch with Our Doctors & Clinics
          </h2>
          <p className="text-gray-600 mt-3 text-base">
            Reach out directly to any of our healthcare specialists. Your message will be delivered to their portal immediately.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-start justify-center gap-10">
          {/* Left: Contact Form */}
          <div className="w-full lg:w-1/2 flex justify-center">
            <ContactForm />
          </div>

          {/* Right: Map & Clinic info */}
          <div className="w-full lg:w-1/2 flex flex-col items-center lg:items-start space-y-6">
            <div className="w-full max-w-lg bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <h3 className="text-xl font-bold text-gray-800 mb-4">📍 Main Headquarters & Branches</h3>
              <div className="space-y-3 text-sm text-gray-700">
                <p className="flex items-center gap-2.5">
                  <span className="text-lg">🏥</span>
                  <span><strong>Location:</strong> Cairo, Egypt (Nasr City & Maadi branches)</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <span className="text-lg">📞</span>
                  <span><strong>Hotline:</strong> +20 2 19555</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <span className="text-lg">✉️</span>
                  <span><strong>Email:</strong> contact@clinic.eg</span>
                </p>
                <p className="flex items-center gap-2.5">
                  <span className="text-lg">⏰</span>
                  <span><strong>Hours:</strong> Open daily from 9:00 AM to 10:00 PM</span>
                </p>
              </div>
            </div>

            <Map />
          </div>
        </div>
      </div>
    </section>
  );
}
