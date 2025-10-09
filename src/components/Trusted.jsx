import React from "react";

const Trusted = () => {
    return (
        <section className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-16 sm:py-20 md:py-24 text-center">
            <div className="max-w-5xl mx-auto px-4">
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-6">Trusted By Millions, Built For You</h3>
                <div className="flex flex-col md:flex-row items-center justify-center gap-8 text-lg">
                    <div>
                        <p className="text-3xl font-bold">29.6M</p>
                        <p className="text-sm">Downloads</p>
                    </div>
                    <div>
                        <p className="text-3xl font-bold">906K</p>
                        <p className="text-sm">Users</p>
                    </div>
                    <div>
                        <p className="text-3xl font-bold">132+</p>
                        <p className="text-sm">Apps</p>
                    </div>
                </div>
            </div>
        </section>

    );
};

export default Trusted;
