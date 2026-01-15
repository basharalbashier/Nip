# Nip API

Minimal in-memory microblogging engine with an HTTP API for Postman testing.

## Run with Docker

```sh
./run.sh
```

Override the host port (defaults to 3000):

```sh
PORT=8080 ./run.sh
```

## Endpoints

All requests and responses are JSON.

### Health check

```
GET /health
```

Response:

```json
{ "ok": true }
```

### Sign up with email

```
POST /signup/email
```

Body:

```json
{ "username": "trump", "email": "trump@gmail.com" }
```

Response:

```json
{ "ok": true, "message": "An email was sent to trump@gmail.com" }
```

### Sign up with SMS

```
POST /signup/sms
```

Body:

```json
{ "username": "obama", "phone": "+1-111-1111" }
```

Response:

```json
{ "ok": true, "message": "An SMS was sent to +1-111-1111" }
```

### Login (OTP simulation)

```
POST /login
```

Body:

```json
{ "username": "trump" }
```

Response:

```json
{ "ok": true, "message": "An email was sent to trump@gmail.com" }
```

### Follow a user

```
POST /follow
```

Body:

```json
{ "follower": "obama", "followee": "trump" }
```

Response:

```json
{ "ok": true }
```

### Create a post

```
POST /post
```

Body:

```json
{ "author": "trump", "content": "I like this Nip thing!" }
```

Response:

```json
{
  "ok": true,
  "post": {
    "id": 1,
    "author": "trump",
    "content": "I like this Nip thing!",
    "timestamp": 1,
    "mentions": [],
    "hashtags": []
  }
}
```

### Fetch a timeline

```
GET /timeline/trump
```

Response:

```json
{
  "ok": true,
  "posts": [
    {
      "id": 4,
      "author": "obama",
      "content": "@trump we're all goofy goobers",
      "timestamp": 4,
      "mentions": ["trump"],
      "hashtags": []
    }
  ]
}
```

Posts are ordered with mentions first (newest to oldest), then followed users and
`#NipNip` posts (newest to oldest), with no duplicates.

### Print all timelines (server stdout)

```
GET /timelines
```

Response:

```json
{ "ok": true, "users": ["trump", "obama", "hillary"] }
```

This endpoint triggers `printTimeline` for every user in insertion order and
prints the timelines to the server's standard output.

## Notes

- State is in-memory only; restarting the container resets all users and posts.
- OTP delivery and push notifications are simulated via `console.log` on the server.
