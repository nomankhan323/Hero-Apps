import app1 from "../assets/demo-app (1).webp";
import app2 from "../assets/demo-app (2).webp";
import app3 from "../assets/demo-app (3).webp";

const appsData = [
    {
        id: 1,
        image: app1,
        title: "Task Master",
        companyName: "HeroSoft",
        description: "Manage your tasks with smart reminders and analytics.",
        size: 25,
        reviews: 1200,
        ratingAvg: 4.8,
        downloads: 5200000,
        ratings: [
            { name: "1 star", count: 100 },
            { name: "2 star", count: 200 },
            { name: "3 star", count: 400 },
            { name: "4 star", count: 800 },
            { name: "5 star", count: 1700 },
        ],
    },
    {
        id: 2,
        image: app2,
        title: "Fitness Pro",
        companyName: "HeroApps",
        description: "Your daily fitness tracker and diet planner.",
        size: 30,
        reviews: 800,
        ratingAvg: 4.6,
        downloads: 4300000,
        ratings: [
            { name: "1 star", count: 90 },
            { name: "2 star", count: 180 },
            { name: "3 star", count: 400 },
            { name: "4 star", count: 600 },
            { name: "5 star", count: 1600 },
        ],
    },
    {
        id: 3,
        image: app3,
        title: "PhotoFix",
        companyName: "Hero Studio",
        description: "Powerful photo editor with AI enhancements.",
        size: 18,
        reviews: 500,
        ratingAvg: 4.5,
        downloads: 2200000,
        ratings: [
            { name: "1 star", count: 50 },
            { name: "2 star", count: 100 },
            { name: "3 star", count: 250 },
            { name: "4 star", count: 400 },
            { name: "5 star", count: 1000 },
        ],
    },
]

export default appsData;