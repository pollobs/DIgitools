import React, { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full">
      <div className="mx-auto container flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">


        <div className="text-3xl font-extrabold bg-linear-to-r from-[#4F39F6] to-[#9216FA] bg-clip-text text-transparent">
          DigiTools
        </div>

  
        <div className="hidden items-center gap-8 md:flex">
          <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600 transition">
            Products
          </a>
          <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600 transition">
            Features
          </a>
          <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600 transition">
            Pricing
          </a>
          <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600 transition">
            Testimonials
          </a>
          <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600 transition">
            FAQ
          </a>
        </div>

  
        <div className="hidden items-center gap-5 md:flex">
          <button className="text-gray-700 hover:text-violet-600 transition cursor-pointer">
            <ShoppingCart size={18} />
          </button>

          <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600 transition">
            Login
          </a>

          <button className="rounded-full bg-violet-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-violet-700 cursor-pointer">
            Get Started
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

  
      {isOpen && (
        <div className="border-t border-gray-200 px-4 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600">
              Products
            </a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600">
              Features
            </a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600">
              Pricing
            </a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600">
              Testimonials
            </a>
            <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600">
              FAQ
            </a>

            <div className="mt-2 flex items-center gap-4">
              <button className="text-gray-700 hover:text-violet-600">
                <ShoppingCart size={18} />
              </button>

              <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600">
                Login
              </a>
            </div>

            <button className="mt-3 w-full rounded-full bg-violet-600 px-5 py-2 text-sm font-medium text-white transition hover:bg-violet-700">
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default Navbar;