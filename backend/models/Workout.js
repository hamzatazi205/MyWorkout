const mongoose = require('mongoose'); //import mongoose

const Schema = mongoose.Schema; //create a schema

//create a workout schema
const workoutSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    reps: {
        type: Number,
        required: true
    },
    load: {
        type: Number,
        required: true
    }
},
{
    timestamps: true //add timestamps to the schema (createdAt, updatedAt)
});


module.exports = mongoose.model('Workout', workoutSchema); //export the model
