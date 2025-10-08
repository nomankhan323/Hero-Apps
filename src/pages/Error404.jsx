import React from "react";
import { Link } from "react-router-dom";

const Error404 = () => {
    return (
        <div className="min-h-[70vh] flex flex-col items-center justify-center px-4 text-center">
            <h1 className="text-6xl font-extrabold text-primary mb-4">404</h1>
            <p className="text-xl mb-4">Oops! Page not found.</p>
            <p className="text-gray-500 mb-6">The page you're looking for doesn't exist or has been moved.</p>
            <Link to="/" className="btn btn-primary">Go Home</Link>
        </div>
    );
};

export default Error404;
