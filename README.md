# BackendSpotify

BackendSpotify is a full-stack music upload application with an Express and MongoDB API and a React/Vite frontend.

Users can register and log in with cookie-based JWT authentication. Artists can upload music files to ImageKit and create albums; standard users can browse music and albums.

## Tech stack

- Frontend: React 19, React Router, Axios, Vite
- Backend: Node.js, Express 5
- Database: MongoDB with Mongoose
- Authentication: JSON Web Tokens and HTTP cookies
- File storage: ImageKit
- Passwords: bcrypt

## Project structure

```text
BackendSpotify/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── src/
│       ├── app.js
│       ├── controllers/
│       ├── db/
│       ├── middlewares/
│       ├── models/
│       ├── routes/
│       └── services/
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── App.jsx
        ├── index.css
        └── pages/
```

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB, local or hosted
- An ImageKit account for music uploads

## Environment variables

Create `backend/.env` with:

```env
MONGO_URI=mongodb://127.0.0.1:27017/backend_spotify
JWT_SECRET=replace_with_a_long_random_secret
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

For MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string.

| Variable | Description |
| --- | --- |
| `MONGO_URI` | MongoDB connection string used by Mongoose |
| `JWT_SECRET` | Secret used to sign and verify JWT cookies |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private key used for music uploads |

Keep secrets out of source control.

## Installation

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Running the application

Start MongoDB, then run the API:

```bash
cd backend
node server.js
```

The API runs at `http://localhost:3000`.

In a second terminal, start the frontend:

```bash
cd frontend
npm run dev
```

The Vite development server runs at `http://localhost:5173`.

## Frontend routes

| Route | Page |
| --- | --- |
| `/` | Welcome page |
| `/register` | User or artist registration |
| `/login` | Login |
| `/getMusics` | Music feed and album search |
| `/getAllAlbum` | Album list |
| `/getAlbum/:albumId` | Album details and its music |
| `/artistTools` | Artist upload options |
| `/uploadMusic` | Artist music upload form |
| `/uploadAlbum` | Artist album creation form |

After login, users are sent to the music feed and artists to the artist tools page. Shared responsive styles for page content, forms, buttons, and audio players are defined in `frontend/src/index.css`.

## API endpoints

### Authentication

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Register a user or artist |
| POST | `/api/auth/login` | Public | Log in and set the JWT cookie |
| POST | `/api/auth/logout` | Public | Clear the JWT cookie |

### Music

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/music/upload` | Artist | Upload a music file |
| POST | `/api/music/album` | Artist | Create an album |
| GET | `/api/music` | User | Get music |
| GET | `/api/music/albums` | User | Get albums |
| GET | `/api/music/albums/:albumId` | User | Get an album and its music |

All protected endpoints use the `token` cookie issued during login or registration.

### Register example

```bash
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"musiclover\",\"email\":\"musiclover@example.com\",\"password\":\"strong-password\",\"role\":\"user\"}" \
  -c cookies.txt
```

Valid roles are `user` and `artist`. The role defaults to `user`.

### Login example

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d "{\"username\":\"musiclover\",\"password\":\"strong-password\"}" \
  -c cookies.txt
```

Login accepts `username`, `email`, or both in the request body. Successful authentication sets the `token` cookie.

### Upload example

```bash
curl -X POST http://localhost:3000/api/music/upload \
  -b cookies.txt \
  -F "title=Sample Track" \
  -F "music=@/path/to/sample.mp3"
```

Uploads require a logged-in account with the `artist` role.

## Build and validation

Build the frontend:

```bash
cd frontend
npm run build
```

Run frontend linting:

```bash
cd frontend
npm run lint
```

## Notes

- The backend accepts CORS requests from `http://localhost:5173` and permits credentials.
- The backend listens on port `3000`; the frontend currently uses that URL directly.
- Usernames and email addresses must be unique.
- Music is uploaded to the `yt-spotify/music` ImageKit folder.
