import React from "react";
import { Link } from "react-router-dom";
import appsData from "../data/appsData";

const Home = () => {
    const topApps = appsData.slice(0, 8);

    return (
        <div>
            <section className="text-center bg-gradient-to-r from-purple-500 to-indigo-500 text-white py-20 relative">
                <div className="container mx-auto">
                    <h1 className="text-4xl font-bold mb-3">
                        Discover the Best Apps Around You
                    </h1>
                    <p className="mb-6">
                        Explore, download, and install amazing apps in one place.
                    </p>
                    <div className="flex justify-center gap-4">
                        <a
                            href="#"
                            className="bg-white text-purple-600 font-semibold px-4 py-2 rounded-lg hover:bg-gray-200"
                        >
                            App Store
                        </a>
                        <a
                            href="#"
                            className="bg-transparent border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-purple-600"
                        >
                            Play Store
                        </a>
                    </div>
                    <img src="../assets/hero.png"
                        alt="mobile"
                        className="mx-auto mt-12 w-60"
                    />
                </div>
            </section>


            <section className="grid md:grid-cols-3 gap-6 mt-10 px-6 text-center">
                <div className="bg-purple-100 p-6 rounded-xl">
                    <h2 className="text-2xl font-bold text-purple-600">100K+</h2>
                    <p>Downloads</p>
                </div>
                <div className="bg-indigo-100 p-6 rounded-xl">
                    <h2 className="text-2xl font-bold text-pink-600">4.5★</h2>
                    <p>Average Rating</p>
                </div>
            </section>

            <section className="mt-14 px-6">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">Trending Apps</h2>
                    <Link
                        to="/apps"
                        className="text-indigo-600 hover:underline font-semibold"
                    >
                        Show All
                    </Link>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {topApps.map((app) => (
                        <Link
                            to={`/app/${app.id}`}
                            key={app.id}
                            className="bg-white rounded-xl shadow-md hover:shadow-lg p-4"
                        >
                            <img
                                src={app.image}
                                alt={app.title}
                                className="w-20 h-20 mx-auto"
                            />
                            <h3 className="text-lg font-bold text-center mt-3">
                                {app.title}
                            </h3>
                            <p className="text-center text-sm text-gray-500">
                                {app.downloads.toLocaleString()}+ downloads
                            </p>
                            <p className="text-center text-yellow-500 mt-1">
                                ⭐ {app.ratingAvg}
                            </p>
                        </Link>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;