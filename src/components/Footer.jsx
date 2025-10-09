import React from "react";

const Footer = () => {
    return (
        <footer className=" from-gray-100 to-gray-200 text-gray-700 py-10 mt-10 border-gray-300">
            <div className="container mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">

                {/* Brand Section */}
                <div>
                    <h2 className="text-xl font-semibold mb-3 text-primary">HeroApps</h2>
                    <p className="text-sm text-gray-600 leading-relaxed">
                        Discover & install amazing apps that make your life easier.
                        We bring you top-rated and trending apps from around the world.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-lg font-semibold mb-3 text-blue-600">Quick <span className="text-indigo-600">Links</span></h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="/" className="hover:text-primary transition">Home</a></li>
                        <li><a href="/all-apps" className="hover:text-primary transition">All Apps</a></li>
                        <li><a href="/top-rated" className="hover:text-primary transition">Top Rated</a></li>
                        <li><a href="/contact" className="hover:text-primary transition">Contact Us</a></li>
                    </ul>
                </div>

                {/* Follow Us */}
                <div>
                    <h3 className="text-lg font-semibold mb-3 text-blue-600">Follow <span className="text-indigo-600">Us</span></h3>
                    <ul className="space-y-2 text-sm">
                        <li><a href="#" className="hover:text-blue-600 transition">Facebook</a></li>
                        <li><a href="#" className="hover:text-sky-500 transition">Twitter</a></li>
                        <li><a href="#" className="hover:text-pink-500 transition">Instagram</a></li>
                        <li><a href="#" className="hover:text-indigo-600 transition">LinkedIn</a></li>
                    </ul>
                </div>
            </div>

            {/* Footer Bottom */}
            <div className="border-t border-gray-300 mt-8 pt-4 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} <span className="text-primary font-medium">HeroApps</span>. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;
