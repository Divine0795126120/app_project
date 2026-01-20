import React, { useState } from "react";
import { Link } from "react-router-dom";

function Navbar() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
        <nav className="bg-gray-400 px-4 py-4 flex justify-between items-center m-4 rounded-lg">
            <h1 className="font-bold text-xl">BrandName</h1>
            <div className="hidden md:flex space-x-4">
                <Link to="/" className="text-gray-300 hover:text-white transition duration-200">Home</Link>
                <Link to="/about" className="text-gray-300 hover:text-white transition duration-200">About</Link>
                <Link to="/service" className="text-gray-300 hover:text-white transition duration-200">Service</Link>
                <Link to="/contact" className="text-gray-300 hover:text-white transition duration-200">Contact</Link>
            </div>
            <button className="bg-blue-600 h-10 px-4 italic rounded hidden md:block">Signup</button>
            <button
                className="md:hidden text-white"
                onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
                ☰
            </button>
            {isMenuOpen && (
                <div className="absolute top-full left-0 right-0 bg-gray-400 m-4 rounded-lg p-4 flex flex-col space-y-2 md:hidden">
                    <Link to="/" className="text-gray-300 hover:text-white transition duration-200">Home</Link>
                    <Link to="/about" className="text-gray-300 hover:text-white transition duration-200">About</Link>
                    <Link to="/service" className="text-gray-300 hover:text-white transition duration-200">Service</Link>
                    <Link to="/contact" className="text-gray-300 hover:text-white transition duration-200">Contact</Link>
                    <button className="bg-blue-600 h-10 px-4 italic rounded self-start">Signup</button>
                </div>
            )}
        </nav>
    );
}

export default Navbar;