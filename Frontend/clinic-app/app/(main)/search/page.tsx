"use client"
import { DOCTOR_API_URL } from "@/lib/constants";
import { useState } from "react";
import PersonSearchIcon from '@mui/icons-material/PersonSearch';
import Link from "next/link";
import Image from "next/image"

function Search() {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);

    try {
      const doctorsRes = await fetch(`${DOCTOR_API_URL}/search/${encodeURIComponent(search.trim())}`, {cache: "no-store"});
      if(!doctorsRes.ok) {
        let errorMsg = "No doctors found matching your search.";
        try {
          const contentType = doctorsRes.headers.get("content-type");
          if (contentType && contentType.includes("application/json")) {
            const errorData = await doctorsRes.json();
            errorMsg = errorData?.title || errorData?.message || (typeof errorData === "string" ? errorData : errorMsg);
          } else {
            const text = await doctorsRes.text();
            if (text) errorMsg = text;
          }
        } catch {
          // ignore parsing error
        }
        setResult([]);
        setError(errorMsg);
        return;
      } else {
        const data = await doctorsRes.json();
        setResult(data);
      }
    } catch (err: any) {
      console.error("Search error:", err);
      setResult([]);
      setError("Failed to connect to the server. Please check your connection and try again.");
    }
    setSearch("");
  } 
  return (
    <main className="min-h-screen">
    <section className="w-full py-12 px-8 flex justify-center">
      <div className="container mx-auto flex flex-col md:max-w-6xl">
        <h1 className="text-blue-500 font-semibold text-5xl p-4">Here for your <span className="text-background-light"> health</span>.</h1>
        <h2 className="text-gray-800 p-4 text-xl">Available anytime, whenever you need us.</h2>

        <form onSubmit={handleSubmit} className="flex flex-col space-y-4">
          <label htmlFor="search" className="text-black font-semibold px-4">Find a doctor by first or last name</label>
          
          <div className="relative w-full max-w-md">
            <input 
              type="search" 
              id="search" 
              value={search}
              onChange={(e) =>setSearch(e.target.value)}
              placeholder="Example: Ahmed, Sara, Tarek..."
              className="w-full border border-8 border-orange-400 px-4 py-3 pr-14 focus:outline-none focus:ring-2 focus:ring-orange-300 rounded-tr-xl rounded-bl-xl rounded-tl-none rounded-br-none"
              required
             
            />
            <button type="submit" className="absolute border border-8 border-orange-400 right-0 top-0 h-full px-4 flex items-center justify-center bg-orange-400 text-white hover:text-orange-800 rounded-tr-xl rounded-br-none">
              <PersonSearchIcon fontSize="large"></PersonSearchIcon>
            </button>
          </div>
        </form>
          
          {error && <p className="bg-red-100 border border-red-400 text-red-700 rounded-md text-sm px-4 py-2 mt-2 max-w-md">{error}</p>}
          
          <div className="flex justify-center w-full py-8">
            <div className="w-full max-w-lg md:max-w-6xl space-y-6">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {result.map((doctor) => (
                <li key={doctor.id} className="flex items-center gap-6 p-6 text-black border border-green-700 rounded-lg shadow-md bg-white hover:shadow-lg">
                  <Image
                    src={doctor.image || "/doctor-icon.svg"}
                    alt="Doctor"
                    width={120}
                    height={120}
                    unoptimized
                    className="border bg-gray-100 rounded-full object-cover w-28 h-28 flex-shrink-0"
                  />

                  <div className="flex-1">
                  <h3 className="semibold text-lg text-gray-800">Dr. {doctor.fullName}</h3>
                  <p className="text-gray-700"><span className="font-medium">Speciality: </span>{" "}{doctor.speciality}</p>
                  <p className="text-gray-700"><span className="font-medium">Clinic: </span>{" "}{doctor.clinicName}</p>
                  
                  <div className="mt-3">
                  <Link href="/book" className='inline-block border border-orange-400 bg-orange-400 text-white px-4 py-2 rounded hover:text-orange-800 transition-colors'>Book Appointment</Link>
                  </div>
                  </div>
                </li>
                ))}
            </ul>
          </div>
          </div>
      </div>
    </section>
    </main>
  );
}

export default Search;