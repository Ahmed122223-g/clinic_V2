"use client";
import { SearchCheck, CalendarCheck, MonitorCheck } from "lucide-react";
import Link from "next/link";

const items = [
  { text: "Find the right specialist for your needs.", header: "Find Specialist", icon: SearchCheck},
  { text: "Pick a time that works for you.", header: "Flexible Date & Time", icon: CalendarCheck},
  { text: "Receive immediate confirmation.", header: "Confirmation", icon: MonitorCheck}
]

export default function BookNow() {
  return (
    <section className="w-full bg-background-light py-8 px-8">
    <div className="container mx-auto flex flex-col md:flex-row items-center justify-center gap-10">
    <div className="md:w-2/5 space-y-6 text-center">
      <h1 className='text-2xl font-bold'>Book Your Appointment in 3 Simple Steps</h1>
      <div className='grid grid-cols-3 gap-12 pt-6'>
        {items.map((items, i) => (
          <div key={i} className='flex flex-col items-center'>
            <items.icon size={40}/>
            <h3 className='font-bold'>{items.header}</h3>
            <p className='text-sm'>{items.text}</p>
          </div>
        ))}
      </div>
    </div>
    <div className="md:w-2/5 flex justify-end p-2 text-lg">
     <Link
    href="/book"
    passHref
    className="px-10 py-4 bg-gradient-to-r from-orange-300 via-orange-400 to-orange-500 hover:from-orange-400 hover:to-orange-600 hover:bg-gradient-to-br font-semibold rounded-xl shadow-lg text-center transition duration-300 focus:outline-none focus:ring-orange-300"
    >
        Schedule Now
      </Link>
    </div>
    </div>
    </section>
  );
}