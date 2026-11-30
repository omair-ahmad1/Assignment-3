// controller with the application logic for the workouts collection (full CRUD).
// routes/workouts.js maps each URL to one of these functions.
//   Create: showAdd + create    Read: list    Update: showEdit + update
//   Delete: remove (runs only after the user confirms in the delete modal)
const mongoose = require('mongoose');
const Workout = require('../models/workout');

// Messages shown in the green banner after a create / update / delete redirect
const STATUS_MESSAGES = {
  created: 'Workout added to your log.',
  updated: 'Workout updated successfully.',
  deleted: 'Workout deleted.'
};

// Only the fields I expect are taken from the submitted form; anything else is ignored
function pickFields(body) {
  return {
    title: body.title,
    type: body.type,
    date: body.date,
    duration: body.duration,
    calories: body.calories === '' ? 0 : body.calories,
    intensity: body.intensity,
    notes: body.notes
  };
}

// Converts a Mongoose validation error into a list of messages to show on the form
function validationMessages(err) {
  if (err.name === 'ValidationError') {
    return Object.values(err.errors).map((e) => e.message);
  }
  if (err.name === 'CastError') {
    return ['One of the values has an invalid format.'];
  }
  return null;
}

// Escapes the search text so special characters cannot break the regular expression
function escapeRegex(text) {
  return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

// READ: GET /workouts - lists all workouts; optional ?q=search&type=Cardio&sort=newest
exports.list = async (req, res, next) => {
  try {
    const q = (req.query.q || '').trim();
    const type = Workout.TYPES.includes(req.query.type) ? req.query.type : '';
    const sort = req.query.sort || 'newest';

    // Build the MongoDB filter from the search box + type dropdown
    const filter = {};
    if (type) filter.type = type;
    if (q) {
      const rx = new RegExp(escapeRegex(q), 'i');
      filter.$or = [{ title: rx }, { notes: rx }];
    }

    // Sort options for the dropdown
    const sorts = {
      newest: { date: -1, createdAt: -1 },
      oldest: { date: 1 },
      longest: { duration: -1 },
      calories: { calories: -1 }
    };

    const workouts = await Workout.find(filter).sort(sorts[sort] || sorts.newest);

    // Summary numbers for the stat cards above the table
    const totals = {
      count: workouts.length,
      minutes: workouts.reduce((sum, w) => sum + w.duration, 0),
      calories: workouts.reduce((sum, w) => sum + (w.calories || 0), 0)
    };

    res.render('workouts/list', {
      title: 'Workouts',
      workouts,
      totals,
      filters: { q, type, sort },
      types: Workout.TYPES,
      statusMessage: STATUS_MESSAGES[req.query.status] || null
    });
  } catch (err) {
    next(err);
  }
};


// CREATE: GET /workouts/add - shows the empty form
exports.showAdd = (req, res) => {
  res.render('workouts/add', {
    title: 'Add Workout',
    workout: { date: new Date(), intensity: 'Medium', calories: '' },
    errors: [],
    types: Workout.TYPES,
    intensities: Workout.INTENSITIES
  });
};

// CREATE: POST /workouts/add - validates and saves the new workout
exports.create = async (req, res, next) => {
  const data = pickFields(req.body);
  try {
    await Workout.create(data);
    res.redirect('/workouts?status=created');
  } catch (err) {
    const errors = validationMessages(err);
    if (!errors) return next(err);
    // Re-show the form with the user's input and the error messages
    res.status(400).render('workouts/add', {
      title: 'Add Workout',
      workout: data,
      errors,
      types: Workout.TYPES,
      intensities: Workout.INTENSITIES
    });
  }
};


// UPDATE: GET /workouts/edit/:id - shows the form pre-filled with the saved values
exports.showEdit = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return next(); // malformed id -> 404
  try {
    const workout = await Workout.findById(req.params.id);
    if (!workout) return next(); // falls through to the 404 page
    res.render('workouts/edit', {
      title: 'Edit Workout',
      workout,
      errors: [],
      types: Workout.TYPES,
      intensities: Workout.INTENSITIES
    });
  } catch (err) {
    next(err);
  }
};

// UPDATE: POST /workouts/edit/:id - saves the changes
exports.update = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return next();
  const data = pickFields(req.body);
  try {
    // runValidators makes Mongoose re-check the rules on update too
    const updated = await Workout.findByIdAndUpdate(req.params.id, data, {
      runValidators: true,
      returnDocument: 'after'
    });
    if (!updated) return next();
    res.redirect('/workouts?status=updated');
  } catch (err) {
    const errors = validationMessages(err);
    if (!errors) return next(err);
    res.status(400).render('workouts/edit', {
      title: 'Edit Workout',
      workout: { _id: req.params.id, ...data },
      errors,
      types: Workout.TYPES,
      intensities: Workout.INTENSITIES
    });
  }
};


// DELETE: POST /workouts/delete/:id - the user has already clicked "Yes, delete" in the confirmation modal.
// A POST is used instead of a GET link so a mistyped URL or crawler cannot delete data.
exports.remove = async (req, res, next) => {
  if (!mongoose.isValidObjectId(req.params.id)) return next();
  try {
    await Workout.findByIdAndDelete(req.params.id);
    res.redirect('/workouts?status=deleted');
  } catch (err) {
    next(err);
  }
};
