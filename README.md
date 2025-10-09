# Hero Apps Store

## Description
**Hero Apps Store** is a modern, responsive web application that allows users to explore, search, and install various apps. The platform includes a Home page, All Apps listing page, detailed App Information pages with interactive charts, and a personalized My Installation page. Users can install apps, manage their installations, and sort apps based on downloads. All installations are stored in the browser's localStorage to provide a seamless user experience.

Key Features:
- Responsive design for desktop and mobile devices
- Home page with banner, state cards, and top apps
- All Apps page with live search and filtering
- App Details page with rating charts using Recharts
- Custom Error Page for invalid routes
- My Installation page with install/uninstall functionality
- Sorting apps by downloads
- Persistent installations using LocalStorage
- Loading animations for page navigation and search

## Technologies Used
- **Frontend:** React.js, JSX, CSS
- **Routing:** React Router
- **State Management:** React useState & useEffect
- **Data Visualization:** Recharts
- **Storage:** LocalStorage for installed apps
- **Deployment:** Vercel / Netlify / Cloudflare Pages
- **Icons & UI:** Figma-based design, custom components

## Folder Structure
src/
├─ components/ # Footer.jsx, Header.jsx, Hero.jsx, Trusted.jsx
├─ data/ # appsData.js
├─ pages/ # AllApps.jsx, AppDetails.jsx, Error.jsx, Home.jsx, Installation.jsx,
├─Routes/ # Routes.jsx
├─ App.jsx
├─ index.jsx
├─ main.jsx
├─ tailwind.config.js
├─ vite.config.js


##Deployment##

-The project can be deployed on Netlify.