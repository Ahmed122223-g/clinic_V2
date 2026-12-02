"use client"
import Link from "next/link";

export default function Welcome() {
  return (
  <section className="w-full bg-background-dark py-12 text-white">
    <div className="flex flex-col md:flex-row items-center justify-between gap-12">
      <div className="flex justify-center w-full">
      <div className="w-full max-w-lg md:max-w-xl space-y-6">
        <h2 className="font-semibold">HEALTHY LIVING EVERY DAY</h2>
        <h3 className="text-2xl font-bold">Your best life begins with strong health </h3>
        <p>Discover trusted doctor and book your appointment easily</p>
        <Link
          href="/search"
          passHref
          className="block w-fit border border-orange-200 rounded text-orange-300 hover:border-orange-400 font-medium text-md px-4 py-3 transition duration-300"
        >
          Find Doctors
        </Link>
      </div>
      </div>
      <div className="md:w-1/2 flex justify-center">
      </div>
    </div>
  </section>
  )
}