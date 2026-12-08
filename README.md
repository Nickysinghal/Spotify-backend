# BackendSpotify

BackendSpotify is a Node.js authentication API built with Express and MongoDB. It supports user registration and login, password hashing, JWT-based authentication, and HTTP cookies.

## Features

- Register new users
- Log in existing users
- Hash passwords with bcrypt
- Generate JWT authentication tokens
- Store JWT tokens in cookies
- Use MongoDB through Mongoose
- Support `user` and `artist` roles

## Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- bcrypt
- JSON Web Tokens (jsonwebtoken)
- cookie-parser
- dotenv

## Project Structure

```text
BackendSpotify/
├── server.js
├── package.json
└── src/
    ├── app.js
    ├── controllers/
    │   └── auth.controller.js
    ├── db/
    │   └── db.js
    ├── models/
    │   └── user.model.js
    └── routes/
        └── auth.routes.js
```

## Prerequisites

- Node.js
- npm
- MongoDB, either local or hosted

## Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd BackendSpotify
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file in the project root:

```env
MONGO_URI=mongodb://127.0.0.1:27017/backend_spotify
JWT_SECRET=replace_with_a_long_random_secret
```

For MongoDB Atlas, set `MONGO_URI` to the connection string provided by your cluster.

## Running the Server

Start the application with:

```bash
node server.js
```

The server runs at:

```text
http://localhost:3000
```

## API Endpoints

### Register a User

```http
POST /api/auth/register
Content-Type: application/json
```

Request body:

```json
{
  "username": "musiclover",
  "email": "musiclover@example.com",
  "password": "strong-password",
  "role": "user"
}
```

Example:

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"musiclover\",\"email\":\"musiclover@example.com\",\"password\":\"strong-password\",\"role\":\"user\"}" \
  -c cookies.txt
```

The `role` field is optional and defaults to `user`. Valid roles are `user` and `artist`.

Successful response:

```json
{
  "message": "User registered successfully",
  "user": {
    "id": "<mongo-user-id>",
    "username": "musiclover",
    "email": "musiclover@example.com",
    "role": "user"
  }
}
```

### Log In

```http
POST /api/auth/login
Content-Type: application/json
```

You can identify a user with either `username` or `email`.

Request body:

```json
{
  "username": "musiclover",
  "password": "strong-password"
}
```

Example:

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"musiclover\",\"password\":\"strong-password\"}" \
  -c cookies.txt
```

Successful response:

```json
{
  "message": "User logged in successfully",
  "user": {
    "id": "<mongo-user-id>",
    "username": "musiclover",
    "email": "musiclover@example.com",
    "role": "user"
  }
}
```

The API returns a JWT in the `token` cookie after successful registration or login.

## Environment Variables

| Variable | Description |
| --- | --- |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret used to sign and verify JWT tokens |

## Notes

- Usernames and email addresses must be unique.
- Passwords are hashed before being stored.
- JWTs contain the user's MongoDB ID and role.
- Keep `JWT_SECRET` private and use a strong value in production.
