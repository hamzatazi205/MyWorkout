require('dotenv').config(); //import and configure dotenv
const express = require('express'); //import express
const workoutRoutes = require('./routes/workouts'); //import workout routes
const mongoose = require('mongoose'); //import mongoose

//express app
const app = express();

//middleware
app.use(express.json()); //middleware to parse json data

app.use((req, res, next) => {
    console.log(req.path, req.method);
    next();
}); //middleware to log requests

//routes
app.use('/api/workouts', workoutRoutes); //use workout routes

//connect to db
mongoose.connect(process.env.MONGODB_URI).then(
    () => {
        //Listen for requests
        PORT = process.env.PORT || 4000;
        app.listen(PORT, () => {
            console.log('Connected to MongoDB');
            console.log('Listening on port', PORT, '!!');
        });
    }
).catch((error) => {
    console.error('Error connecting to MongoDB:', error);
});

