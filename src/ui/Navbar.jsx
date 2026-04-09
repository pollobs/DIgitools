import React, { useState } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";
import Button from "./Button";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="z-10">
      <div className="mx-auto container flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8 relative">


        <div className="text-3xl font-extrabold bg-linear-to-r from-[#4F39F6] to-[#9216FA] bg-clip-text text-transparent">
          DigiTools
        </div>

  
        <div className="hidden items-center gap-8 lg:flex">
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

  
        <div className="hidden items-center gap-5 lg:flex">
          <button className="text-gray-700 hover:text-violet-600 transition cursor-pointer">
            <ShoppingCart> </ShoppingCart>
          </button>

          <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600 transition">
            Login
          </a>
          <Button text="Get Started"></Button>
        </div>

        {/* Mobile Menu Button */}
        <div className=" lg:hidden flex justify-center items-center gap-4">
          <button className="text-gray-700 hover:text-violet-600">
                <ShoppingCart></ShoppingCart>
              </button>
        <button
          className="text-gray-700"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X> </X> : <Menu></Menu>}
        </button>
        </div>

        {/* Mobile Menu */}
         {isOpen && (
        <div className="absolute left-0 top-full w-full bg-white border-t border-gray-200 px-4 py-4 lg:hidden">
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

              <a href="#" className="text-sm font-medium text-gray-700 hover:text-violet-600">
                Login
              </a>

              <Button text="Get Started"></Button>
          </div>
        </div>
      )}

      </div>

  
     
    </nav>
  );
}

export default Navbar;