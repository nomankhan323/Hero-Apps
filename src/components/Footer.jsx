import React from "react";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-8 mt-12">
            <div className="container mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                    <p className="font-semibold text-lg">HeroApps</p>
                    <p className="text-xs sm:text-sm text-gray-400">Discover & Install Amazing Apps</p>
                </div>
                <div className="flex items-center gap-4 text-center sm:text-left">
                    <p className="text-sm text-gray-400">
                        © {new Date().getFullYear()} HeroApps. All rights reserved.
                    </p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
