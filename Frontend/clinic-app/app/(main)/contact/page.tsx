import GetInTouch from '@/components/GetInTouch';

export const metadata = {
  title: 'Contact Us - Clinic Appointment Booking System',
  description: 'Get in touch with our clinic and send direct inquiries to our specialists.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <GetInTouch />
    </main>
  );
}
