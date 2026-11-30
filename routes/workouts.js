// route file for the workouts collection (mounted at /workouts in config/app.js).
// Each route only hands the request to a controller function.
const express = require('express');
const router = express.Router();
const workoutController = require('../controllers/workoutController');

router.get('/', workoutController.list);               // Read   - list all workouts
router.get('/add', workoutController.showAdd);         // Create - show form
router.post('/add', workoutController.create);         // Create - save form
router.get('/edit/:id', workoutController.showEdit);   // Update - show form
router.post('/edit/:id', workoutController.update);    // Update - save form
router.post('/delete/:id', workoutController.remove);  // Delete - after confirmation

module.exports = router;
