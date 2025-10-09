import React from "react";
import { Link } from "react-router-dom";
import appsData from "../data/appsData";
import heroImg from "../assets/hero.png";

const Home = () => {
    const topApps = appsData.slice(0, 8);

    return (
        <div>

            {/* Hero Section */}
            <section className="relative text-center pt-20 px-6 overflow-hidden">
                <div className="max-w-5xl mx-auto text-center relative z-10">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                        We Build <br />
                        <span className="text-purple-700">Productive</span> Apps
                    </h1>
                    <p className="mb-6 sm:mb-8 md:mb-10 text-base sm:text-lg md:text-xl opacity-90">
                        At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.
                    </p>
                    <div className="flex justify-center gap-2 sm:gap-4 flex-wrap">
                        <a href="#" className="bg-white font-semibold px-4 md:px-6 py-2 md:py-3 rounded-xl shadow-lg transition hover:opacity-95">
                            App Store
                        </a>
                        <a href="#" className="bg-transparent border border-white px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold shadow-lg transition hover:bg-white hover:text-gray-800">
                            Play Store
                        </a>
                    </div>

                    {/* Hero Image */}
                    <img
                        src={heroImg}
                        alt="mobile"
                        className="mx-auto mt-6 sm:mt-8 md:mt-10 lg:mt-12 w-56 sm:w-64 md:w-80 lg:w-96 xl:w-[28rem] drop-shadow-2xl"
                    />
                </div>
                <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
            </section>

            {/* Trusted Section */}
            <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 sm:py-20 md:py-24 text-center">
                <div className="max-w-5xl mx-auto px-4">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Trusted By Millions, Built For You</h3>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-8 text-lg">
                        <div>
                            <p className="text-3xl sm:text-4xl md:text-5xl font-bold">29.6M</p>
                            <p className="text-sm sm:text-base">Downloads</p>
                        </div>
                        <div>
                            <p className="text-3xl sm:text-4xl md:text-5xl font-bold">906K</p>
                            <p className="text-sm sm:text-base">Users</p>
                        </div>
                        <div>
                            <p className="text-3xl sm:text-4xl md:text-5xl font-bold">132+</p>
                            <p className="text-sm sm:text-base">Apps</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Trending Apps */}
            <section className="mt-14 px-6 max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Trending Apps</h2>
                    <Link to="/apps" className="text-indigo-600 hover:underline font-semibold">
                        Show All
                    </Link>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                    {topApps.map((app) => (
                        <Link
                            to={`/app/${app.id}`}
                            key={app.id}
                            className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-4 md:p-5 text-center"
                        >
                            <img
                                src={app.image}
                                alt={app.title}
                                className="w-20 sm:w-24 md:w-28 h-20 sm:h-24 md:h-28 mx-auto object-contain mb-3 md:mb-4"
                            />
                            <h3 className="text-base sm:text-lg md:text-xl font-semibold">{app.title}</h3>
                            <p className="text-xs sm:text-sm text-gray-500">{app.downloads.toLocaleString()}+ downloads</p>
                            <p className="text-yellow-500 mt-1">⭐ {app.ratingAvg}</p>
                        </Link>
                    ))}
                </div>
            </section>

        </div>
    );
};

export default Home;
