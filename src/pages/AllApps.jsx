import React, { useEffect, useState } from "react";
import appsData from "../data/appsData";
import { useNavigate } from "react-router-dom";

const AllApps = () => {
    const [search, setSearch] = useState("");
    const [sortOrder, setSortOrder] = useState("default");
    const [filteredApps, setFilteredApps] = useState(appsData);
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        setLoading(true);
        const t = setTimeout(() => {
            let result = appsData.filter((a) =>
                a.title.toLowerCase().includes(search.trim().toLowerCase())
            );

            if (sortOrder === "high-low") {
                result = [...result].sort((a, b) => b.downloads - a.downloads);
            } else if (sortOrder === "low-high") {
                result = [...result].sort((a, b) => a.downloads - b.downloads);
            }

            setFilteredApps(result);
            setLoading(false);
        }, 300);

        return () => clearTimeout(t);
    }, [search, sortOrder]);

    return (
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 mt-20">
            <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">All Apps</h1>
                    <p className="text-sm text-gray-500">Browse all available apps</p>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                    <p className="text-sm text-gray-600 hidden md:block">
                        Total: {filteredApps.length}
                    </p>

                    <input
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        placeholder="Search apps..."
                        className="input input-bordered bg-white text-gray-800 w-full md:w-64"
                    />

                    <select
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                        className="select select-bordered bg-white text-gray-800"
                    >
                        <option value="default">Sort By</option>
                        <option value="high-low">Download: High → Low</option>
                        <option value="low-high">Download: Low → High</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            ) : filteredApps.length === 0 ? (
                <div className="py-12 text-center text-gray-500">
                    <p className="mb-2 font-semibold">No App Found</p>
                    <p>Try different keywords or clear the search.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {filteredApps.map((app) => (
                        <div
                            key={app.id}
                            className="bg-white rounded-xl shadow-md p-3 md:p-4 hover:shadow-xl transition cursor-pointer"
                            onClick={() => navigate(`/app/${app.id}`)}
                        >
                            <div className="flex items-center gap-3 md:gap-4">
                                <img
                                    src={app.image}
                                    alt={app.title}
                                    className="w-14 md:w-16 h-14 md:h-16 object-cover rounded-lg"
                                />
                                <div className="flex-1">
                                    <h3 className="text-sm md:text-lg font-semibold text-gray-800">
                                        {app.title}
                                    </h3>
                                    <p className="text-xs md:text-sm text-gray-500">
                                        {app.companyName}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-3 md:mt-4 flex items-center justify-between text-sm md:text-base">
                                <p className="text-gray-600">
                                    {app.downloads.toLocaleString()} downloads
                                </p>
                                <p className="text-primary font-semibold">
                                    {app.ratingAvg} ★
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default AllApps;
