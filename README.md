# 🌱 EcoTrack — Smart Waste Management Dashboard

A responsive web dashboard prototype for a **Smart Waste Management and Bin Level Detection System**. EcoTrack aims to make waste collection smarter through bin-level monitoring, status tracking and data-driven collection planning.

## 📸 Dashboard Preview

![EcoTrack Smart Waste Management Dashboard](screenshots/smartwastemanagment.png)

## 🎯 Problem Statement

Traditional waste collection systems often depend on fixed schedules and manual inspection. This can lead to overflowing bins, unnecessary collection trips and inefficient waste management.

EcoTrack is designed to support smarter waste monitoring by providing a centralized dashboard for tracking bin fill levels and identifying bins that require attention.

## ✨ Key Features

- **Dashboard Overview:** Displays total bins, average fill level, bins requiring attention and daily collections.
- **Bin Monitoring:** Provides an overview of individual bin fill levels and status.
- **Alert Monitoring:** Highlights bins with high fill levels.
- **Collection Analytics:** Visualizes weekly waste collection data.
- **Responsive Interface:** Designed for convenient use across different screen sizes.
- **Interactive Dashboard UI:** Sidebar navigation and organized monitoring sections.

## 🛠️ Technology Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Development server and build tool |
| JavaScript | Application logic |
| CSS3 | Styling and responsive design |
| Recharts | Data visualization |
| Lucide React | Icons |

## 🏗️ Proposed System Architecture

The following architecture represents the planned complete system.

```mermaid
flowchart TD
    A[Waste Bin] --> B[Ultrasonic Sensor HC-SR04]
    B --> C[ESP32 Microcontroller]
    C --> D[MQTT / HTTP Communication]
    D --> E[Backend API]
    E --> F[Database]
    F --> G[EcoTrack Web Dashboard]
    G --> H[Monitoring and Analytics]
    G --> I[Email / SMS Alerts]
```

## 🚧 Development Status

**Current Version: Frontend Dashboard Prototype**

| Module | Status |
|---|---|
| Dashboard UI | Completed |
| Sample bin data | Completed |
| Dashboard analytics | Completed |
| ESP32 integration | Planned |
| Ultrasonic sensor integration | Planned |
| Backend API | Planned |
| Database integration | Planned |
| Real-time monitoring | Planned |
| Email / SMS notifications | Planned |

*Note: The current version uses static sample data. Physical sensors, backend services and real-time data connectivity are not yet implemented.*

## 🔮 Future Enhancements

- Integrate ESP32 with HC-SR04 ultrasonic sensors.
- Implement real-time bin-level monitoring.
- Develop backend APIs for sensor data processing.
- Store monitoring data in a database.
- Introduce automated alerts when bin levels exceed 80%.
- Add location-based bin tracking.
- Explore optimized waste collection routes.
- Test sensor accuracy and system reliability.

## 💻 Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Steps

**1. Clone the repository**

```bash
git clone https://github.com/megha-cse/Smart-Waste-Management.git
```

**2. Navigate to the project folder**

```bash
cd Smart-Waste-Management
```

**3. Install dependencies**

```bash
npm install
```

**4. Start the development server**

```bash
npm run dev
```

**5. Open the application**

Visit the local URL provided by Vite, usually:

```text
http://localhost:5173
```

## 📁 Project Structure

```text
Smart-Waste-Management/
│
├── screenshots/
│   └── smartwastemanagment.png
│
├── src/
│   ├── App.jsx
│   ├── data.js
│   ├── main.jsx
│   └── styles.css
│
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
├── .gitignore
└── README.md
```

## 👩‍💻 Project Information

**Project Name:** EcoTrack — Smart Waste Management Dashboard

**Domain:** Smart City / IoT / Waste Management

**Current Focus:** Frontend Dashboard Development

**Repository:** [Smart-Waste-Management](https://github.com/megha-cse/Smart-Waste-Management)

---

*Building towards smarter, cleaner and more sustainable communities. 🌍*