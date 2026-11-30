// route file for the public pages - the splash (home) page and the About page.
const express = require('express');
const router = express.Router();
const Workout = require('../models/workout');

// Splash page: also reads the totals from the database to show on the page
async function home(req, res) {
  let stats = null;
  try {
    // If the database is unreachable the page still loads, just without the stats
    const all = await Workout.find().sort({ date: -1 }).limit(500);
    stats = {
      count: all.length,
      minutes: all.reduce((s, w) => s + w.duration, 0),
      calories: all.reduce((s, w) => s + (w.calories || 0), 0)
    };
  } catch (err) {
    console.error('Home page stats unavailable:', err.message);
  }
  res.render('index', { title: 'Home', stats });
}
router.get('/', home);
router.get('/home', home);

// About page
router.get('/about', (req, res) => {
  res.render('about', { title: 'About' });
});

module.exports = router;
