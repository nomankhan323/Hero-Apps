import React from "react";
import { Link } from "react-router-dom";
import appsData from "../data/appsData";
import heroImg from "../assets/hero.png";
import appStoreIcon from "../assets/icon-appstore.png";
import playStoreIcon from "../assets/icon-playstore.png";

const Home = () => {
    const topApps = appsData.slice(0, 8);

    return (
        <div>

            {/* Hero Section */}
            <section className="relative text-center pt-20 px-6 overflow-hidden">
                <div className="max-w-5xl mx-auto relative z-10">
                    <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 drop-shadow-lg">
                        We Build <br />
                        <span className="text-purple-700">Productive</span> Apps
                    </h1>
                    <p className="mb-6 sm:mb-8 md:mb-10 text-base sm:text-lg md:text-xl opacity-90">
                        At HERO.IO, we craft innovative apps designed to make everyday life simpler, smarter, and more exciting.
                    </p>

                    {/* Buttons with icons */}
                    <div className="flex justify-center gap-4 flex-wrap mt-4">
                        <a
                            href="https://apps.apple.com/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-white font-semibold px-4 md:px-6 py-2 md:py-3 rounded-xl shadow-lg transition hover:opacity-95"
                        >
                            <img src={appStoreIcon} alt="App Store" className="w-5 h-5 md:w-6 md:h-6" />
                            App Store
                        </a>
                        <a
                            href="https://play.google.com/store"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 bg-transparent border border-white px-4 md:px-6 py-2 md:py-3 rounded-xl font-semibold shadow-lg transition hover:bg-white hover:text-gray-800"
                        >
                            <img src={playStoreIcon} alt="Play Store" className="w-5 h-5 md:w-6 md:h-6" />
                            Play Store
                        </a>
                    </div>

                    <img
                        src={heroImg}
                        alt="mobile"
                        className="mx-auto mt-8 md:mt-12 w-48 md:w-60 lg:w-72 drop-shadow-2xl"
                    />
                </div>

                {/* Hero background overlay */}
                <div className="absolute inset-0 bg-black/10 backdrop-blur-sm"></div>
            </section>

            {/* Trusted Section */}
            <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 sm:py-20 md:py-24 text-center">
                <div className="max-w-5xl mx-auto px-4">
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">
                        Trusted By Millions, Built For You
                    </h3>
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
            <section className="w-full bg-gray-100 py-14 px-4">
                <div className="max-w-6xl mx-auto">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-3xl sm:text-4xl font-bold text-gray-800">Trending Apps</h2>
                        <Link to="/apps" className="text-indigo-600 hover:underline font-semibold">
                            Show All
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                        {topApps.map((app) => (
                            <Link
                                to={`/app/${app.id}`}
                                key={app.id}
                                className="bg-white rounded-xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1 px-1 md:px-2 p-2 text-center"
                            >
                                {/* Image বড় */}
                                <img
                                    src={app.image}
                                    alt={app.title}
                                    className="w-28 sm:w-32 md:w-36 h-28 sm:h-32 md:h-36 mx-auto object-contain mb-3"
                                />

                                {/* Title */}
                                <h3 className="text-base sm:text-lg md:text-xl font-semibold">{app.title}</h3>

                                {/* Downloads + Rating এক লাইনে */}
                                <div className="flex justify-center items-center gap-3 mt-2 text-sm text-gray-500">
                                    <span>⬇️ {app.downloads.toLocaleString()}+</span>
                                    <span>⭐ {app.ratingAvg}</span>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
