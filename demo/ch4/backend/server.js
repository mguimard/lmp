
import express from "express";
import http from "node:http";
import { WebSocket, WebSocketServer } from "ws";

const app = express();
const server = http.createServer(app);

const wss = new WebSocketServer({ server });

app.use(express.static("public"));

wss.on("connection", (ws) => {
    console.log("Client connected");

    ws.on("message", (message) => {
        // Broadcast to all connected clients
        console.log('Client sends', message.toString())
        for (const client of wss.clients) {
            if (client.readyState === WebSocket.OPEN) {
                client.send(message.toString());
            }
        }
    });

    ws.on("close", () => {
        console.log("Client disconnected");
    });
});

server.listen(3000, () => {
    console.log("Chat server running at http://localhost:3000");
});
