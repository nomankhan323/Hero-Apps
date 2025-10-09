import React, { useEffect, useState } from "react";
import toast, { Toaster } from "react-hot-toast";

const Installation = () => {
    const [apps, setApps] = useState([]);
    const [sortOrder, setSortOrder] = useState("default");
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const saved = JSON.parse(localStorage.getItem("installedApps") || "[]");
        setTimeout(() => {
            setApps(saved);
            setLoading(false);
        }, 300);
    }, []);

    useEffect(() => {
        let copy = [...apps];
        if (sortOrder === "high-low") copy.sort((a, b) => b.downloads - a.downloads);
        else if (sortOrder === "low-high") copy.sort((a, b) => a.downloads - b.downloads);
        setApps(copy);
    }, [sortOrder]);

    const handleUninstall = (id) => {
        const updated = apps.filter((a) => a.id !== id);
        setApps(updated);
        localStorage.setItem("installedApps", JSON.stringify(updated));
        toast.success("App uninstalled");
    };

    return (
        <div className="container mx-auto px-4 py-8">
            <Toaster />
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-bold">My Installation</h1>
                <div className="flex items-center gap-3">
                    <label className="text-sm text-gray-600">Sort</label>
                    <select
                        className="px-3 py-2 border border-gray-300 rounded-md text-sm bg-white focus:ring-2 focus:ring-primary focus:outline-none"
                        value={sortOrder}
                        onChange={(e) => setSortOrder(e.target.value)}
                    >
                        <option value="default">Default</option>
                        <option value="high-low">High → Low (downloads)</option>
                        <option value="low-high">Low → High (downloads)</option>
                    </select>
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center py-12">
                    <span className="loading loading-spinner loading-lg text-primary"></span>
                </div>
            ) : apps.length === 0 ? (
                <div className="py-16 text-center text-gray-500">
                    <p className="mb-2 font-semibold">No installed apps yet</p>
                    <p>Install apps from the apps page to see them here.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {apps.map((app) => (
                        <div key={app.id} className="bg-white p-4 rounded-xl shadow">
                            <img src={app.image} alt={app.title} className="w-full h-40 object-cover rounded-md mb-3" />
                            <h3 className="font-semibold">{app.title}</h3>
                            <p className="text-sm text-gray-500 mb-3">{app.companyName}</p>
                            <div className="flex justify-between items-center">
                                <p className="text-sm text-gray-600">{app.downloads.toLocaleString()} downloads</p>
                                <button
                                    onClick={() => handleUninstall(app.id)}
                                    className="px-3 py-1 bg-red-500 text-white text-sm rounded-md hover:bg-red-600 transition"
                                >
                                    Uninstall
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Installation;
