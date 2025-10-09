import React from "react";
import { Link } from "react-router-dom";
import errorImg from "../assets/error-404.png";

const ErrorPage = () => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen text-center p-6">
            <img src={errorImg} alt="404 Error" className="w-60 mb-6 animate-pulse" />
            <h1 className="text-4xl font-bold mb-2 text-red-600">Oops!</h1>
            <p className="text-gray-600 mb-4">
                The page you’re looking for doesn’t exist.
            </p>
            <Link
                to="/"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2 px-4 rounded-lg transition-all"
            >
                Go Back Home
            </Link>
        </div>
    );
};

export default ErrorPage;