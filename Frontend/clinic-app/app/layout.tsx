import type { Metadata } from 'next';
import './globals.css';
import { inter, montserrat } from './fonts';

export const metadata: Metadata = {
  title: 'Clinic Appointment Booking',
  description: 'Book your clinic appointment online',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${montserrat.variable}`}>
      <body className="bg-background m-0">
        {children}
      </body>
    </html>
  );
}