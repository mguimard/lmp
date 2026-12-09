"""Backend pédagogique minimal pour les TPs Fetch, CORS et SSE."""

import json
import time
import threading

from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urlparse


HOST = "127.0.0.1"
PORT = 8000
FRONTEND_ORIGIN = "http://localhost:8080"

TASKS = [
    {
        "id": "backend-1",
        "title": "Interroger le backend Python",
        "done": False
    },
    {
        "id": "backend-2",
        "title": "Tester la gestion des erreurs",
        "done": True
    },
]

# Clients actuellement abonnés au SSE
SSE_CLIENTS = []

# Protection de la liste SSE lorsqu'elle est utilisée
# par plusieurs threads.
SSE_LOCK = threading.Lock()


class ApiHandler(BaseHTTPRequestHandler):

    def _send_headers(self, status, content_type="application/json"):
        self.send_response(status)

        self.send_header(
            "Content-Type",
            f"{content_type}; charset=utf-8"
        )

        if self.headers.get("Origin") == FRONTEND_ORIGIN:
            self.send_header(
                "Access-Control-Allow-Origin",
                FRONTEND_ORIGIN
            )

        self.send_header(
            "Access-Control-Allow-Methods",
            "GET, POST, OPTIONS"
        )

        self.send_header(
            "Access-Control-Allow-Headers",
            "Content-Type"
        )

        self.end_headers()

    def _send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")

        self._send_headers(status)

        self.wfile.write(body)
        self.wfile.flush()

    def do_OPTIONS(self):
        self._send_headers(204)

    # --------------------------------------------------
    # GET
    # --------------------------------------------------

    def do_GET(self):
        path = urlparse(self.path).path

        # -----------------------------
        # GET /api/tasks
        # -----------------------------

        if path == "/api/tasks":
            self._send_json(200, TASKS)
            return

        # -----------------------------
        # GET /api/events
        # -----------------------------

        if path == "/api/events":

            self._send_headers(
                200,
                "text/event-stream"
            )

            # Ajouter le client à la liste des abonnés
            with SSE_LOCK:
                SSE_CLIENTS.append(self)
                client_count = len(SSE_CLIENTS)

            print(
                f"Client SSE connecté ({client_count} clients)"
            )

            try:
                # On garde la connexion ouverte.
                #
                # Le client reste ici tant qu'il ne ferme
                # pas sa connexion SSE.
                while True:
                    time.sleep(1)

            except (
                BrokenPipeError,
                ConnectionResetError
            ):
                pass

            finally:

                # Supprimer le client lorsqu'il se déconnecte
                with SSE_LOCK:
                    if self in SSE_CLIENTS:
                        SSE_CLIENTS.remove(self)

                    client_count = len(SSE_CLIENTS)

                print(
                    f"Client SSE déconnecté ({client_count} clients)"
                )

            return

        # -----------------------------
        # Route inconnue
        # -----------------------------

        self._send_json(
            404,
            {"error": "Route inconnue"}
        )

    # --------------------------------------------------
    # SSE
    # --------------------------------------------------

    def my_send_sse_event(self, task):

        event = json.dumps({
            "type": "task-updated",
            "task": task
        })

        message = (
            "event: task-updated\n"
            f"data: {event}\n"
            "\n"
        ).encode("utf-8")

        disconnected_clients = []

        # Faire une copie de la liste.
        # On évite de garder le lock pendant
        # l'écriture réseau.
        with SSE_LOCK:
            clients = list(SSE_CLIENTS)

        for client in clients:

            try:
                client.wfile.write(message)
                client.wfile.flush()

                print(
                    f"Événement SSE envoyé à {client.client_address}"
                )

            except (
                BrokenPipeError,
                ConnectionResetError
            ):

                disconnected_clients.append(client)

        # Supprimer les clients déconnectés
        if disconnected_clients:

            with SSE_LOCK:

                for client in disconnected_clients:

                    if client in SSE_CLIENTS:
                        SSE_CLIENTS.remove(client)

    # --------------------------------------------------
    # POST
    # --------------------------------------------------

    def do_POST(self):

        path = urlparse(self.path).path

        if path != "/api/tasks":
            self._send_json(
                404,
                {"error": "Route inconnue"}
            )
            return

        try:

            length = int(
                self.headers.get(
                    "Content-Length",
                    "0"
                )
            )

            payload = json.loads(
                self.rfile.read(length)
            )

            title = str(
                payload.get("title", "")
            ).strip()

            if not title or len(title) > 120:
                raise ValueError

        except (
            ValueError,
            TypeError,
            json.JSONDecodeError
        ):

            self._send_json(
                400,
                {
                    "error":
                    "Le titre doit contenir entre "
                    "1 et 120 caractères"
                }
            )

            return

        # -----------------------------
        # Création de la tâche
        # -----------------------------

        task = {
            "id": f"backend-{len(TASKS) + 1}",
            "title": title,
            "done": False
        }

        TASKS.append(task)

        print(f"Nouvelle tâche : {task}")

        # -----------------------------
        # Notification SSE
        # -----------------------------

        self.my_send_sse_event(task)

        # -----------------------------
        # Réponse au POST
        # -----------------------------

        self._send_json(
            201,
            task
        )

    # --------------------------------------------------
    # Logs
    # --------------------------------------------------

    def log_message(self, format_string, *args):
        print(
            f"[{self.log_date_time_string()}] "
            f"{format_string % args}"
        )


# ======================================================
# Serveur
# ======================================================

if __name__ == "__main__":

    server = ThreadingHTTPServer(
        (HOST, PORT),
        ApiHandler
    )

    print(
        f"Backend TaskFlow disponible sur "
        f"http://{HOST}:{PORT}"
    )

    print(
        f"Origine CORS autorisée : "
        f"{FRONTEND_ORIGIN}"
    )

    try:

        server.serve_forever()

    except KeyboardInterrupt:

        print("\nArrêt du backend")

    finally:

        server.server_close()
