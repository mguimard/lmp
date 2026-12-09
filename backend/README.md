# Backend Python des TPs

Backend HTTP minimal, sans dépendance externe, utilisé par le TP 4.

## Démarrer

Depuis la racine du projet :

```bash
python3 backend/server.py
```

Le serveur écoute sur `http://127.0.0.1:8000`.

## Routes

- `GET /api/tasks` : retourne les tâches en JSON.
- `POST /api/tasks` : crée une tâche avec `{ "title": "..." }`.
- `GET /api/events` : envoie un événement Server-Sent Event.
- `OPTIONS ...` : répond aux requêtes CORS du frontend.

L'origine `http://localhost:8080` est autorisée pour illustrer CORS. Ce réglage est volontairement explicite et ne doit pas être remplacé par `*` avec des credentials.

## Tester rapidement

```bash
curl http://127.0.0.1:8000/api/tasks
curl -X POST http://127.0.0.1:8000/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Nouvelle tâche"}'
curl -i -H 'Origin: http://localhost:8080' http://127.0.0.1:8000/api/tasks
```
