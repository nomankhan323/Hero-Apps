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
                <div className="relative z-10 flex flex-col items-center">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                        We Build <br />
                        <span className="text-purple-700">Productive</span> Apps
                    </h1>
                    <p className="mb-6 md:mb-8 text-base md:text-lg opacity-90 max-w-3xl">
                        At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.
                    </p>

                    {/* Buttons */}
                    <div className="flex justify-center gap-4 flex-wrap mt-4">
                        <a href="https://apps.apple.com/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-white font-semibold px-4 md:px-6 py-2 md:py-3 rounded-xl shadow-lg transition hover:opacity-95">
                            App Store
                        </a>
                        <a href="https://play.google.com/store" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 bg-transparent border border-white px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold shadow-lg transition hover:bg-white hover:text-gray-800">
                            Play Store
                        </a>
                    </div>

                    {/* Hero Image */}
                    <div className="mt-10 w-full flex justify-center">
                        <img
                            src={heroImg}
                            alt="mobile"
                            className="w-full max-w-[40rem] md:max-w-[48rem] lg:max-w-[56rem] object-contain drop-shadow-2xl"
                        />
                    </div>
                </div>

                {/* Overlay */}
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

            {/* Trending Apps Section (Hero bg color-এর মতো) */}
            <section className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 px-6">
                <div className="max-w-6xl mx-auto">
                    {/* Section Title */}
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-3xl sm:text-4xl font-bold">Trending Apps</h2>
                        <Link to="/apps" className="text-white hover:underline font-semibold">
                            Show All
                        </Link>
                    </div>

                    {/* Apps Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
                        {topApps.map((app) => (
                            <Link
                                to={`/app/${app.id}`}
                                key={app.id}
                                className="rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 p-4 md:p-5 text-center"
                            >
                                <img
                                    src={app.image}
                                    alt={app.title}
                                    className="w-24 sm:w-28 md:w-32 h-24 sm:h-28 md:h-32 mx-auto object-contain mb-3 md:mb-4"
                                />
                                <h3 className="text-base sm:text-lg md:text-xl font-semibold text-white">{app.title}</h3>
                                <p className="flex justify-center items-center gap-2 mt-1 text-white">
                                    ⭐ {app.ratingAvg}
                                </p>
                            </Link>
                        ))}
                    </div>

                </div>
            </section>

        </div>
    );
};

export default Home;
