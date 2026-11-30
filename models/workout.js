//this is my Mongoose model for one workout session. Documents are stored in the "workouts" collection. 
// The schema also defines the validation rules for the forms.
const mongoose = require('mongoose');

// Allowed values - also reused to build the dropdown lists in the add/edit forms
const TYPES = ['Strength', 'Cardio', 'Flexibility', 'Sports'];
const INTENSITIES = ['Low', 'Medium', 'High'];

const workoutSchema = new mongoose.Schema(
  {
    // Name of the session, exmaple is "Upper Body Push Day"
    title: {
      type: String,
      required: [true, 'Workout title is required.'],
      trim: true,
      maxlength: [80, 'Title must be 80 characters or fewer.']
    },
    // Category of the workout
    type: {
      type: String,
      required: [true, 'Please choose a workout type.'],
      enum: { values: TYPES, message: 'Please choose a valid workout type.' }
    },
    // Day the workout happened
    date: {
      type: Date,
      required: [true, 'Please enter the workout date.']
    },
    // Length of the session in minutes
    duration: {
      type: Number,
      required: [true, 'Duration (minutes) is required.'],
      min: [1, 'Duration must be at least 1 minute.'],
      max: [600, 'Duration cannot be more than 600 minutes.']
    },
    // Estimated calories burned (optional)
    calories: {
      type: Number,
      min: [0, 'Calories cannot be negative.'],
      max: [10000, 'Calories must be 10,000 or fewer.'],
      default: 0
    },
    // How hard the session felt
    intensity: {
      type: String,
      enum: { values: INTENSITIES, message: 'Please choose a valid intensity.' },
      default: 'Medium'
    },
    // Free-text notes: exercises, sets x reps, how it felt, etc. (optional)
    notes: {
      type: String,
      trim: true,
      maxlength: [500, 'Notes must be 500 characters or fewer.'],
      default: ''
    }
  },
  {
    collection: 'workouts'     
  }
);

const Workout = mongoose.model('Workout', workoutSchema);

// Expose the option lists so the controller and views can reuse them
Workout.TYPES = TYPES;
Workout.INTENSITIES = INTENSITIES;

module.exports = Workout;
