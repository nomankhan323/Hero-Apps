import React from "react";

const Trusted = () => {
    return (
        <section className="bg-gradient-to-b from-indigo-600 via-purple-600 to-pink-500 text-white py-20 mb-20 md:mb-28 lg:mb-32 text-center relative z-10">
            <div className="container mx-auto px-6 flex flex-col items-center">

                <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
                    Trusted By Millions, Built For <span className="text-yellow-300">You</span>
                </h2>

                {/* 🔹 Stats */}
                <div className="flex flex-wrap justify-center gap-10 text-center">
                    <div>
                        <h3 className="text-4xl font-bold">29.6M</h3>
                        <p className="text-white/80">Active Users</p>
                    </div>
                    <div>
                        <h3 className="text-4xl font-bold">960K</h3>
                        <p className="text-white/80">Reviews</p>
                    </div>
                    <div>
                        <h3 className="text-4xl font-bold">132+</h3>
                        <p className="text-white/80">Countries</p>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Trusted;
