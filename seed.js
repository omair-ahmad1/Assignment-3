// optional helper script (npm run seed) that fills the "workouts" collection
// with sample data so the list page can be demonstrated. It first clears existing workouts.
const path = require('path');
try { require('dotenv').config({ path: path.join(__dirname, '.env') }); }
catch (e) { if (process.loadEnvFile) process.loadEnvFile(path.join(__dirname, '.env')); }

const mongoose = require('mongoose');
const Workout = require('./models/workout');

// Returns the date N days ago
const daysAgo = (n) => { const d = new Date(); d.setUTCHours(0, 0, 0, 0); d.setUTCDate(d.getUTCDate() - n); return d; };

const samples = [
  { title: 'Upper Body Push Day', type: 'Strength', date: daysAgo(1), duration: 60, calories: 380, intensity: 'High', notes: 'Bench 4x8, overhead press 3x10, dips 3x12.' },
  { title: '5K Easy Run', type: 'Cardio', date: daysAgo(2), duration: 32, calories: 320, intensity: 'Medium', notes: 'Conversational pace along the lake.' },
  { title: 'Leg Day', type: 'Strength', date: daysAgo(6), duration: 70, calories: 450, intensity: 'High', notes: 'Squat 5x5, RDL 3x8, lunges 3x12.' },
  { title: 'Pickup Basketball', type: 'Sports', date: daysAgo(8), duration: 90, calories: 600, intensity: 'Medium', notes: 'Full-court games at the rec centre.' },
  { title: 'Mobility & Stretch', type: 'Flexibility', date: daysAgo(9), duration: 20, calories: 60, intensity: 'Low', notes: 'Hamstrings, shoulders, thoracic spine.' },
  { title: 'Interval Bike Ride', type: 'Cardio', date: daysAgo(11), duration: 50, calories: 480, intensity: 'High', notes: '6 x 4 min hard efforts.' }
];

(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    await Workout.deleteMany({});
    await Workout.insertMany(samples);
    console.log(`Seeded ${samples.length} workouts.`);
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
})();
