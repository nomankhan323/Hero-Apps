import React from "react";
import { NavLink, Link } from "react-router-dom";
import logo from "../assets/logo.png"

const Header = () => {
    const navLinks = [
        { path: "/", name: "Home" },
        { path: "/apps", name: "Apps" },
        { path: "/installation", name: "Installation" },
    ];

    return (
        <header className=" bg-white shadow-sm sticky top-0 z-50">
            <div className="container mx-auto px-4 py-3 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3">
                    <img src={logo} alt="logo" className="w-8 h-8 object-contain" />
                    <h1 className="font-bold text-lg text-gray-800">Hero<span className="text-indigo-600">-Apps</span></h1>
                </Link>

                <nav className="flex items-center gap-6">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `text-sm font-medium ${isActive ? "text-indigo-600 border-b-2 border-indigo-600 pb-1" : "text-gray-700 hover:text-indigo-600"
                                }`
                            }
                        >
                            {link.name}
                        </NavLink>
                    ))}
                </nav>

                <a
                    href="https://github.com/yourusername"
                    target="_blank"
                    rel="noreferrer"
                    className="bg-gradient-to-r from-[#6B4EFF] to-[#9F4BFF] text-white px-10 py-2.5 rounded font-semibold shadow-lg hover:opacity-95 transition-all"
                >
                    Contribute
                </a>

            </div>
        </header >
    );
};

export default Header;