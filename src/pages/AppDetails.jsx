import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import appsData from "../data/appsData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";
import toast, { Toaster } from "react-hot-toast";

const AppDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const appId = parseInt(id, 10);
    const app = appsData.find((a) => a.id === appId);
    const [installed, setInstalled] = useState(false);

    useEffect(() => {
        const installedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");
        if (app && installedApps.some((x) => x.id === app.id)) setInstalled(true);
    }, [app]);

    const handleInstall = () => {
        if (!app) return;
        const installedApps = JSON.parse(localStorage.getItem("installedApps") || "[]");
        if (!installedApps.some((x) => x.id === app.id)) {
            installedApps.push(app);
            localStorage.setItem("installedApps", JSON.stringify(installedApps));
            setInstalled(true);
            toast.success(`${app.title} installed`);
        } else {
            setInstalled(true);
            toast(`${app.title} already installed`);
        }
    };

    if (!app) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-bold mb-3">App not found</h2>
                <p className="text-gray-600 mb-6">We couldn't find the app you're looking for.</p>
                <button className="btn btn-primary" onClick={() => navigate("/apps")}>
                    Back to all apps
                </button>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-8">
            <Toaster />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8 items-start">
                <div className="md:col-span-1">
                    <img src={app.image} alt={app.title} className="w-full rounded-xl shadow-lg" />
                </div>

                <div className="md:col-span-2">
                    <h1 className="text-3xl font-bold">{app.title}</h1>
                    <p className="text-sm text-green-500 mb-4">{app.companyName}</p>

                    <div className="flex flex-wrap gap-3 md:gap-4 mb-4">
                        <div className="px-3 py-2 bg-base-200 text-base-content rounded-lg shadow-sm">{app.size} MB</div>
                        <div className="px-3 py-2 bg-base-200 text-base-content rounded-lg shadow-sm">{app.reviews.toLocaleString()} reviews</div>
                        <div className="px-3 py-2 bg-base-200 text-base-content rounded-lg shadow-sm">{app.downloads.toLocaleString()} downloads</div>
                        <div className="px-3 py-2 bg-base-200 text-base-content rounded-lg shadow-sm">{app.ratingAvg} ★</div>
                    </div>

                    <div className="mb-6 flex flex-wrap gap-3">
                        <button
                            onClick={handleInstall}
                            disabled={installed}
                            className={`px-5 py-2 rounded-lg text-white font-semibold mr-3 ${installed
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-gradient-to-r from-indigo-500 to-purple-600 hover:opacity-90"
                                }`}
                        >
                            {installed ? "Installed" : "Install"}
                        </button>
                        <button
                            className="px-5 py-2 rounded-lg border border-indigo-500 text-indigo-500 hover:bg-indigo-500 hover:text-white transition"
                            onClick={() => window.scrollTo({ top: document.body.scrollHeight, behavior: "smooth" })}
                        >
                            View Description
                        </button>
                    </div>

                    <div className="mb-8">
                        <h3 className="text-xl font-semibold mb-3">User Rating</h3>
                        <div style={{ width: "100%", height: 260 }}>
                            <ResponsiveContainer>
                                <BarChart data={app.ratings}>
                                    <XAxis dataKey="name" />
                                    <YAxis />
                                    <Tooltip />
                                    <Bar dataKey="count" fill="#6366f1" />
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xl font-semibold mb-2">Description</h3>
                        <p className="text-gray-700 leading-relaxed">{app.description}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AppDetails;
