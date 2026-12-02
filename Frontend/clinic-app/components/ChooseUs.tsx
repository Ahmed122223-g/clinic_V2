"use client"
import Image from "next/image"

export default function ChooseUs() {
    return(
    <section className="flex flex-col md:flex-row items-center justify-center gap-12 py-8">
        <div className="md:w-2/5 flex justify-center">
            <div className="w-full max-w-sm md:max-w-md p-4">
                <Image 
                src="/clinic.png" 
                alt="Clinic"
                width={400}
                height={400}
                className="rounded-lg shadow-lg"
                />
            </div>
        </div>
        <div className="md:w-2/5 flex justify-center">
            <div className="w-full max-w-lg space-y-4 p-4">
                <h2 className="text-2xl font-bold">The Benefits of Choosing Us</h2>
                <p> We respect and adhere to the following:</p>
                <ul className="list-disc pl-6 marker:text-orange-500 text-gray-700">
                    <li className="p-2"><strong>Easy Online Booking:</strong> Schedule your appointment in minutes with our modern and user-friendly platform.</li>
                    <li className="p-2"><strong>Support 24/7:</strong> Our team is here for you, ready to help whenever you need it.</li>
                    <li className="p-2"><strong>Qualified Specialists: </strong>Get care from highly experienced doctors.</li>
                </ul>
            </div>
        </div>
    </section>
    )
}