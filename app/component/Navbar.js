"use client";

import Link from "next/link";
import { useState } from "react";
import { UserButton } from "@clerk/nextjs";
import { useUser } from "@clerk/nextjs";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
const user =useUser()
console.log(user)
  return (
    <nav className="bg-white border-b shadow-sm fixed top-0 left-0 w-full z-50">
      <div className="max-w-6xl mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          
          <Link href="/" className="text-xl font-semibold text-gray-800">
            MyApp
          </Link>

          
          <div className="hidden md:flex space-x-6">
            <Link href="/" className="text-gray-700 hover:text-blue-600">
              Home
            </Link>
            <Link href="/Forums" className="text-gray-700 hover:text-blue-600">
              Forums
            </Link>
            <Link href="/contact" className="text-gray-700 hover:text-blue-600">
              UserChat
            </Link>
            <div><UserButton/></div>
          </div>

        
          <button
            className="md:hidden text-gray-700"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            ☰
          </button>
        </div>
      </div>

     
      {menuOpen && (
        <div className="md:hidden px-4 pb-4">
          <Link href="/" className="block py-2 text-gray-700 hover:text-blue-600">
            Home
          </Link>
          <Link href="/Forums" className="block py-2 text-gray-700 hover:text-blue-600">
            Forums
          </Link>
          <Link href="/contact" className="block py-2 text-gray-700 hover:text-blue-600">
            Userchat
          </Link>
          <div><UserButton/></div>
        </div>
        
      )}
    </nav>
  );
};

export default Navbar;
