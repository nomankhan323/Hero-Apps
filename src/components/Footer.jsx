import React from "react";
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";

const Footer = () => {
    return (
        <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-gray-300 py-10 mt-10">
            <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

                <div>
                    <h2 className="text-xl font-semibold mb-3 text-white">HeroApps</h2>
                    <p className="text-sm text-gray-400">
                        Discover & install amazing apps that make your life easier.
                        We bring you top-rated and trending apps from around the world.
                    </p>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-3 text-white">Quick Links</h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="/" className="hover:text-white transition">Home</a></li>
                        <li><a href="/all-apps" className="hover:text-white transition">All Apps</a></li>
                        <li><a href="/top-rated" className="hover:text-white transition">Top Rated</a></li>
                        <li><a href="/contact" className="hover:text-white transition">Contact Us</a></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-lg font-semibold mb-3 text-white">Follow Us</h3>
                    <div className="flex items-center gap-4 text-gray-400 text-xl">
                        <a href="#" className="hover:text-blue-500 transition"><FaFacebook /></a>
                        <a href="#" className="hover:text-sky-400 transition"><FaTwitter /></a>
                        <a href="#" className="hover:text-pink-500 transition"><FaInstagram /></a>
                        <a href="#" className="hover:text-blue-600 transition"><FaLinkedin /></a>
                    </div>
                </div>
            </div>

            <div className="border-t border-gray-700 mt-8 pt-4 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} <span className="text-white font-medium">HeroApps</span>. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
