# Community Safety Hub - Backend (Socket.io version)

## Setup

1. Install dependencies:
   ```
   npm install
   ```
2. Create a `.env` file (a template is included). Set `MONGO_URI` to your MongoDB connection string.

3. Run the server:
   ```
   node server.js
   ```

## API Endpoints

- `POST /api/sos/`  -> Create an SOS. JSON body example:
  ```
  {
    "reporterName": "Alice",
    "type": "medical",
    "location": { "lat": 12.9716, "lng": 77.5946 },
    "description": "Person fainted near the bus stop"
  }
  ```
- `GET /api/sos/` -> List recent SOS entries.

## WebSocket Events (Socket.io)

- Server emits `broadcast_sos` with SOS payload when a new SOS is created.
- Client can emit `join_responders` to join the `responders` room and receive responder-targeted broadcasts.
