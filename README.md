# TerraQuest Explorer 🌍

A responsive travel discovery web application built with **React and JavaScript**. TerraQuest Explorer helps users discover destinations around the world, explore travel experiences, search for locations, view destination images, check current weather conditions, and explore locations through interactive maps.

## ✨ Features

- **Destination Search:** Search for destinations using location-based search.
- **Popular Destinations:** Discover featured destinations from around the world.
- **Latest Trips:** Explore selected travel destinations and trip inspiration.
- **Explore by Experience:** Browse adventure, beaches, culture, food, nature, and city life experiences.
- **Destination Details:** Explore destination information and related travel content.
- **Weather Information:** Retrieve current weather conditions for selected destinations.
- **Interactive Maps:** Explore destination locations using interactive maps.
- **Destination Images:** Display relevant destination images using Wikimedia Commons.
- **Responsive Design:** Optimized layouts for desktop, tablet, and mobile devices.
- **Loading and Error States:** Handle API requests, loading indicators, and unavailable information.

## 📸 Screenshots

### Homepage
![TerraQuest Explorer Homepage](./screenshots/homepage.png)

### Destination Packages
![Destination Packages](./screenshots/destination-packages.png)

### Explore
![Explore Destinations](./screenshots/explore.png)

### Experiences
![Travel Experiences](./screenshots/experiences.png)

## 🛠️ Tech Stack

**Frontend**
- React
- JavaScript (ES6+)
- HTML5
- CSS3
- React Router
- Lucide React

**Development Tools**
- Vite
- ESLint
- npm
- Git and GitHub

**API Integration**
- REST APIs
- Fetch API

## 🌐 APIs Used

| API | Purpose |
|---|---|
| Open-Meteo Geocoding API | Location search and geographic coordinates |
| Open-Meteo Weather API | Current destination weather information |
| Wikimedia Commons API | Destination images |

## 📁 Project Structure

```text
terraquest-explorer/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── data/
│   ├── pages/
│   ├── services/
│   │   ├── geocodingApi.js
│   │   ├── imageApi.js
│   │   └── weatherApi.js
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 🚀 Getting Started

Follow these instructions to run the project locally.

### Prerequisites

- Node.js
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/alfiyaanas-136/terraquest-explorer.git
```

### 2. Navigate to the project directory

```bash
cd terraquest-explorer
```

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal to explore the application.

## 📜 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates an optimized production build |
| `npm run lint` | Runs ESLint checks |
| `npm run preview` | Previews the production build |

## 📌 Project Status

The core application features, destination discovery experience, API integrations, responsive layouts, and main pages have been implemented.

The project is undergoing final code verification, production deployment, and portfolio preparation.

## 👩‍💻 Author

Developed as a React portfolio project.

## 📄 License

This project is created for educational and portfolio purposes.