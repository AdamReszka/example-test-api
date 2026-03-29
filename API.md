# API Reference

Base URL: `http://localhost:3000` (replace with your hosting URL in production)

---

## GET /health

Health check. Use this to verify the server is up and responding.

**Request**
```
GET /health
```

**Response `200 OK`**
```json
{
  "status": "ok",
  "timestamp": "2024-01-15T10:30:00.000Z",
  "uptime": 42.5
}
```

**curl example**
```bash
curl http://localhost:3000/health
```

---

## POST /echo

Accepts any JSON object and returns it back. Use this to verify that POST requests with a body are handled correctly.

**Request**
```
POST /echo
Content-Type: application/json
```

**Body** — any valid JSON object, for example:
```json
{
  "message": "hello",
  "value": 123
}
```

**Response `200 OK`**
```json
{
  "received": {
    "message": "hello",
    "value": 123
  },
  "timestamp": "2024-01-15T10:30:00.000Z"
}
```

**Response `400 Bad Request`** — when body is missing or empty:
```json
{
  "error": "Request body must be a non-empty JSON object."
}
```

**curl example**
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"message": "hello", "value": 123}'
```

---

## Running locally

```bash
npm install
npm start
```

The server listens on port `3000` by default. Override with the `PORT` environment variable:

```bash
PORT=8080 npm start
```
