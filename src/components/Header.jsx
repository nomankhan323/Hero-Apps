import React from "react";
import { NavLink, Link } from "react-router-dom";

const Header = () => {
    const navLinks = [
        { path: "/", name: "Home" },
        { path: "/apps", name: "Apps" },
        { path: "/installation", name: "Installation" },
    ];

    return (
        <header className="bg-gradient-to-r from-purple-600 to-indigo-600 text-white shadow-md">
            <div className="container mx-auto flex justify-between items-center p-4">
                <Link to="/" className="flex items-center gap-2">
                    <img src="../assets/logo.png" alt="logo" className="w-8 h-8" />
                    <h1 className="font-bold text-lg">App Galaxy</h1>
                </Link>

                <nav className="flex gap-6">
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.path}
                            to={link.path}
                            className={({ isActive }) =>
                                `hover:text-gray-200 ${isActive ? "border-b-2 border-white pb-1" : ""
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
                    className="bg-white text-purple-600 font-semibold px-3 py-1 rounded-lg hover:bg-gray-200"
                >
                    Contribute
                </a>
            </div>
        </header >
    );
};

export default Header;