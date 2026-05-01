const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// replace with your MongoDB connection
mongoose.connect("YOUR_MONGO_URI");

const Workout = mongoose.model("Workout", {
  exercise: String,
  sets: Number,
  reps: Number,
  weight: Number,
  date: { type: Date, default: Date.now }
});

app.post("/workouts", async (req, res) => {
  const workout = new Workout(req.body);
  await workout.save();
  res.send(workout);
});

app.get("/workouts", async (req, res) => {
  const workouts = await Workout.find();
  res.send(workouts);
});

app.listen(5000, () => console.log("Server running on port 5000"));