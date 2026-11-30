# HeartSync 💗

### Feel the emotions, even when miles apart.

HeartSync is a real-time emotional connection platform designed for long-distance couples and friends. It helps people express their feelings, share emotional moments, and feel connected through interactive animations, heartbeat experiences, and live communication.

## 💡 Problem Statement

Long-distance relationships and friendships often lack the small emotional interactions that make people feel close. Text messages and video calls cannot always communicate feelings such as comfort, affection, excitement, or the warmth of being together.

## 💖 Solution

HeartSync creates a shared digital emotional experience where two people can connect through emotions, animations, heartbeat interactions, and real-time messaging—regardless of distance.

## ✨ Features

- **Create & Join Rooms:** Create a private room and invite another person to join using the room code.
- **Real-Time Connection:** See when your partner joins or leaves the room.
- **Emotion Sharing:** Share emotions with your partner through interactive experiences.
- **Emotion-Based Animations:** Visual animations that respond to the selected emotion.
- **Virtual Hug Experience:** Experience a virtual hug through animated characters.
- **Hand-Holding Experience:** Share a hand-holding interaction with your partner.
- **Heartbeat Experience:** A heartbeat-themed interaction designed to make the connection feel more personal.
- **Real-Time Chat:** Exchange messages inside your shared room.
- **Typing Indicator:** See when your partner is typing.
- **Character Selection:** Choose avatars or characters for your experience.
- **Activity History:** View interactions and shared activities within the session.

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- JavaScript
- CSS animations

### Backend
- Node.js
- Express.js
- Socket.IO

### Deployment & Development
- Docker
- Docker Compose
- Git & GitHub

## 🏗️ Architecture

HeartSync uses a frontend and backend architecture connected through HTTP and real-time WebSocket communication.

```text
          User 1                         User 2
             │                              │
             ▼                              ▼
      ┌─────────────┐                ┌─────────────┐
      │  Frontend   │                │  Frontend   │
      │  React + Vite│               │ React + Vite│
      └──────┬──────┘                └──────┬──────┘
             │                              │
             └──────────┬───────────────────┘
                        │
                        ▼
                ┌───────────────┐
                │    Backend    │
                │ Node + Express│
                │  Socket.IO    │
                └───────────────┘
                        │
                        ▼
             Real-time room events,
             messages and emotions
```

## 🚀 Run with Docker (Recommended)

### Prerequisites

- Docker Desktop installed
- Docker Compose available through Docker Desktop

### 1. Clone the repository

```bash
git clone https://github.com/Umamaheswari9866/Heartsync.git
cd Heartsync
```

### 2. Build and start HeartSync

```bash
docker compose up --build
```

Docker Compose builds and starts the frontend and backend services.

### 3. Open the application

Open the frontend URL configured in `docker-compose.yaml` in your browser.

### 4. Stop the application

```bash
docker compose down
```

## 💻 Run Locally Without Docker

### Prerequisites

- Node.js LTS
- npm

### Start the Backend

Open Terminal 1:

```bash
cd backend
npm install
npm start
```

The backend runs on the port configured in the backend application.

Check the health endpoint:

```text
http://localhost:3000/health
```

### Start the Frontend

Open Terminal 2:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend development URL displayed in the terminal.

## 👫 How to Test HeartSync with Two Users

1. Start HeartSync using Docker or the local setup.
2. Open the frontend in your browser.
3. Enter your name and select a character/avatar.
4. Create a room.
5. Share the room code with your partner.
6. Open HeartSync in another browser or device.
7. Enter the partner's name and join using the room code.
8. Once connected, try sharing emotions, sending messages, using animations, and exploring heartbeat interactions.

## ⚙️ Environment Configuration

Environment configuration may be required when running the frontend and backend separately or when connecting across devices.

- Refer to the provided `.env.example` file for the available environment variables.
- Do not commit private `.env` files, credentials, or secrets to GitHub.
- The application should be started using the documented Docker setup without requiring personal secret keys.

## 🌐 Network Access

For users on the same network, the frontend and backend must be configured to communicate through an address reachable by both devices.

For users connecting from different networks or locations, HeartSync requires a publicly accessible deployment of the frontend and backend. Localhost and private LAN IP addresses are not accessible to remote users over the internet.

## 📦 Project Structure

```text
HeartSync/
│
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── Dockerfile
│   ├── index.html
│   ├── package.json
│   ├── .env.example
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── components/
│       │   ├── ChatBox.jsx
│       │   └── EmotionAnimation.jsx
│       └── styles/
│           └── HeartSync.css
│
├── docker-compose.yaml
├── README.md
└── .gitignore
```

## 💰 Dependencies & Cost

HeartSync's prototype uses open-source technologies including React, Vite, Node.js, Express, Socket.IO, and Docker.

- No paid AI model is required for the current prototype.
- The core real-time communication functionality uses Socket.IO.
- The prototype can be run locally using Docker.
- Hosting costs may apply when deploying the application publicly.
- The prototype does not depend on a paid AI voice service or AI model.

## 🎯 Target Audience

- Long-distance couples
- Long-distance friends
- People looking for meaningful digital emotional interactions
- Individuals who want creative ways to express feelings remotely

## 📈 Future Enhancements

- Physical emotional connection device
- Advanced interactive animations
- Secure user authentication
- Persistent room and activity storage
- Mobile application
- Personalized emotional experiences
- Public cloud deployment
- Enhanced privacy and security

## 🏆 Hackathon Project

HeartSync is developed as a prototype to explore how technology can create meaningful emotional connections between people separated by distance.

**The goal is simple: make distance feel a little smaller.**

---

Made with ❤️ for meaningful connections.