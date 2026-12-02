'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const Nav = () => {
  const pathname = usePathname();

  return (
    <nav className="flex flex-wrap items-center justify-between gap-4 text-center my-4 px-6 w-full">
      <div className="flex flex-wrap items-center gap-6">
        <Link 
          href="/" 
          className={`hover:text-orange-300 text-white font-medium text-md px-2 transition duration-300 ${
            pathname === '/' ? 'underline text-orange-300 font-bold' : ''
          }`}
        >
          Home
        </Link>
        <Link
          href="/book"
          className={`hover:text-orange-300 text-white font-medium text-md px-2 transition duration-300 ${
            pathname === '/book' ? 'underline text-orange-300 font-bold' : ''
          }`}
        >
          Book
        </Link>
        <Link
          href="/search"
          className={`hover:text-orange-300 text-white font-medium text-md px-2 transition duration-300 ${
            pathname === '/search' ? 'underline text-orange-300 font-bold' : ''
          }`}
        >
          Search
        </Link>
        <Link
          href="/contact"
          className={`hover:text-orange-300 text-white font-medium text-md px-2 transition duration-300 ${
            pathname === '/contact' ? 'underline text-orange-300 font-bold' : ''
          }`}
        >
          Contact Us
        </Link>
      </div>
    </nav>
  );
};

export default Nav;
