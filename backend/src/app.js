const express = require('express');
const cookieParser = require('cookie-parser');
const cors = require('cors');
const app = express();
const authRoutes = require('./routes/auth.routes');
const musicRoutes = require("./routes/music.routes")

app.use(express.json());
app.use(cookieParser());
app.use(cors({credentials: true, origin: 'http://localhost:5173'}));
app.use('/api/auth', authRoutes);
app.use("/api/music",musicRoutes)

module.exports = app;