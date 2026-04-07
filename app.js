const express = require('express');
require('dotenv').config();
require('./config/db');
const studentRoutes = require('./routes/studentRoutes.js');

const app = express();

//Middleware
app.use(express.json());

//Test route
app.get('/', (req, res) => {
    res.send("Student API runs..");
});

//Create Student
app.use('/', studentRoutes)

//Start Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port: ${PORT}`);
});