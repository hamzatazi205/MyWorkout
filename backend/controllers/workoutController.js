const Workout = require('../models/Workout'); //import the workout model
const mongoose = require('mongoose'); //import mongoose


//GET all workouts
const getWorkouts = async (req, res) => {

    //get all workouts and sort them by createdAt in descending order
    const workouts = await Workout.find({}).sort({createdAt : -1}); 
    res.status(200).json(workouts); //return the workouts
}

//GET a single workout
const getWorkout = async (req, res) => {
    //get the workout ID from the request parameters
    const { id } = req.params; 
    if (!mongoose.Types.ObjectId.isValid(id)) {
        //return an error if the ID is not valid
        return res.status(400).json({ error: "Workout not found" });
    }
    try {
        const workout = await Workout.findById(id); //find the workout by ID
        if (!workout) {
            //return an error if the workout is not found
            return res.status(404).json({ error: "Workout not found" }); 
        }
        res.status(200).json(workout); //return the workout
    } catch (error) {
        //return the error message
        res.status(400).json({ error: error.message }); 
    }
}

//POST a new workout
const createWorkout = async (req, res) =>{
    const { title, reps, load } = req.body; //destructure the request body
    try {
        const workout = await Workout.create({ title, reps, load }); //create a new workout
        res.status(201).json(workout); //return the created workout
    } catch (error) {
        res.status(400).json({ error: error.message }); //return the error message
    }
}

//UPDATE a workout
const updateWorkout = async (req, res) => {
    //get the workout ID from the request parameters
    const {id} = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
        //return an error if the ID is not valid
        return res.status(400).json({ error: "Workout not found" });
    }

    try {
        //update the workout with the new data
        const workout = await Workout.findByIdAndUpdate({_id: id}, {...req.body}, {new: true}); 
        if (!workout) {
            //return an error if the workout is not found
            return res.status(404).json({ error: "Workout not found" }); 
        }
        res.status(200).json(workout); //return the updated workout
    } catch (error) {
        res.status(400).json({ error: error.message }); //return the error message
    }
    
}


//DELETE a workout

const deleteWorkout = async (req, res) => {
    const { id } = req.params; //get the workout ID from the request parameters
    
    if (!mongoose.Types.ObjectId.isValid(id)) {
        //return an error if the ID is not valid
        return res.status(400).json({ error: "Workout not found" });
    }
    try {
        //find the workout by ID and delete it
        const workout = await Workout.findOneAndDelete({_id : id});
        if (!workout) {
            //return an error if the workout is not found
            return res.status(404).json({ error: "Workout not found" }); 
        }
        res.status(200).json({ message: "Workout deleted" }); //return a success message
    } catch (error) {
        res.status(400).json({ error: error.message }); //return the error message
    }
}





module.exports = {
    createWorkout,
    getWorkouts,
    getWorkout,
    updateWorkout,
    deleteWorkout
}