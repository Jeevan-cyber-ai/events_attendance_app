const express = require('express');
const cors = require('cors');
const path = require("path");
const connectDB = require('./Connection/db');
const dotenv = require("dotenv");
dotenv.config();

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors({
  origin: "http://localhost:5173", // allow only your frontend
  credentials: true,               // allow cookies/authorization headers
}));

app.use("/uploads", express.static("uploads"));


connectDB();


app.get("/", (req, res) => {
  res.send("Hello World");
});


// Routes
app.use('/auth', require('./Router/Auth'));
app.use('/events', require('./Router/Events'));
app.use('/dashboard', require('./Router/Dashboard'));



app.listen(process.env.PORT, () => {
    console.log(`server started at ${process.env.PORT}`);
});