# HeartSync — Full Frontend + Backend Prototype

A romantic, cinematic realtime private-room prototype inspired by the supplied **A Neon Love Journey** GIF. It includes the landing screen, create/join room flow, partner presence, emotion sharing, chat, typing indicator, character/avatar choices, heartbeat event and activity history.

## Requirements
- Node.js (LTS) installed
- Windows PowerShell or Command Prompt

## Start backend (Terminal 1)
```powershell
cd backend
npm.cmd install
npm.cmd start
```
The server listens on `http://localhost:4000`. Check it by opening `http://localhost:4000/health`.

## Start frontend (Terminal 2)
```powershell
cd frontend
npm.cmd install
npm.cmd run dev
```
Open the Vite local URL shown in Terminal 2 (usually `http://localhost:5173`).

## Test two people
1. Open the frontend in one browser tab, enter a name, and choose an avatar.
2. Click **Create Room** and copy the generated room code.
3. Open a second browser (or Incognito window) and use **Join Room** with that code.
4. When the second person joins, the connected status appears. Test emotions and messages.

## Important notes
- The backend is a local development server. Both users must be able to reach the same backend to connect. For testing on two devices on the same Wi-Fi, change `VITE_API_URL` in a frontend `.env` file to the host computer's LAN IP and configure the backend CORS / firewall as appropriate.
- Rooms are stored in memory; restarting the backend clears rooms. This prototype is not deployed, persistent, or production-secured.
- The emotion scene is a CSS animation prototype. It uses stylized characters and effects; it is not a rendered video or advanced 3D character animation.
- If PowerShell blocks npm's script wrapper, use `npm.cmd` as shown above. Do not run `npm .cmd start`.
