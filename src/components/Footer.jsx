import React from "react"

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-300 py-6 mt-12">
            <div className="container mx-auto text-center">
                <p className="text-sm">
                    © {new Date().getFullYear()}App Galaxy. All rights reserved.
                </p>
                <p className="mt-2 text-xs text-gray-500">
                    Built with ❤️ using React, Tailwind CSS & DaisyUI
                </p>
            </div>
        </footer>
    );
};

export default Footer;