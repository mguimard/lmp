
const express = require("express");

const app = express();

const HOST = "127.0.0.1";
const PORT = 8000;
const FRONTEND_ORIGINS = [
  "http://localhost:8080",
  "http://127.0.0.1:8080"
];

const TASKS = [
  {
    id: "backend-1",
    title: "Interroger le backend Python",
    done: false
  },
  {
    id: "backend-2",
    title: "Tester la gestion des erreurs",
    done: true
  }
];

// Les clients actuellement abonnés au SSE
const sseClients = [];

// Lire le JSON envoyé par le client
app.use(express.json());

// --------------------------------------------------
// CORS
// --------------------------------------------------

app.use(function (req, res, next) {
    if (FRONTEND_ORIGINS.includes(req.headers.origin)) {
      res.setHeader(
        "Access-Control-Allow-Origin",
        req.headers.origin
      );
    }

  res.setHeader(
    "Access-Control-Allow-Methods",
    "GET, POST, OPTIONS"
  );

  res.setHeader(
    "Access-Control-Allow-Headers",
    "Content-Type"
  );

  // Requête CORS preflight
  if (req.method === "OPTIONS") {
    return res.sendStatus(204);
  }

  next();
});

// --------------------------------------------------
// GET /api/tasks
// --------------------------------------------------

app.get("/api/tasks", function (req, res) {
  res.status(200).json(TASKS);
});

// --------------------------------------------------
// GET /api/events
// --------------------------------------------------

app.get("/api/events", function (req, res) {
    res.setHeader("Content-Type", "text/event-stream; charset=utf-8");
    res.setHeader("Cache-Control", "no-cache");
    res.setHeader("Connection", "keep-alive");

    // On ajoute ce client à la liste des abonnés
    sseClients.push(res);

    console.log("Client SSE connecté. Nombre de clients :", sseClients.length);

    // Quand le client se déconnecte
    req.on("close", function () {
        const index = sseClients.indexOf(res);

        if (index !== -1) {
            sseClients.splice(index, 1);
        }

        console.log(
            "Client SSE déconnecté. Nombre de clients :",
            sseClients.length
        );
    });
});


// --------------------------------------------------
// POST /api/tasks
// --------------------------------------------------

app.post("/api/tasks", function (req, res) {
  var payload = req.body || {};

  var title = String(payload.title || "").trim();

  if (!title || title.length > 120) {
    return res.status(400).json({
      error:
        "Le titre doit contenir entre 1 et 120 caractères"
    });
  }

  var task = {
    id: "backend-" + (TASKS.length + 1),
    title: title,
    done: false
  };

  TASKS.push(task);

    // Message SSE
    const event = JSON.stringify({
        type: "task-updated",
        task: task
    });

    // Envoyer l'événement à TOUS les clients abonnés
    sseClients.forEach(function (client) {
        client.write("event: task-updated\n");
        client.write("data: " + event + "\n\n");
    });

  res.status(201).json(task);
});

// --------------------------------------------------
// Route inconnue
// --------------------------------------------------

app.use(function (req, res) {
  res.status(404).json({
    error: "Route inconnue"
  });
});

// --------------------------------------------------
// Démarrage du serveur
// --------------------------------------------------

app.listen(PORT, HOST, function () {
  console.log(
    "Backend TaskFlow disponible sur http://" +
      HOST +
      ":" +
      PORT
  );

  console.log(
    "Origine CORS autorisée : " +
      FRONTEND_ORIGINS
  );
});


