require('dotenv').config(); // loads the MongoDB credentials from .env

let createError = require('http-errors');
let express = require('express');
let path = require('path');
let cookieParser = require('cookie-parser');
let logger = require('morgan');

let indexRouter = require('../routes/index');
let workoutsRouter = require('../routes/workouts'); // changed users/books routers to workouts

let app = express();

const mongoose = require('mongoose');
let DB = require('./db')
mongoose.connect(DB.URI).catch((err) => console.error(err.message)); // stops a crash if the connection fails
let mongoDB = mongoose.connection;
mongoDB.on('error',console.error.bind(console,'Connection Error'));
mongoDB.once('open',()=>{
  console.log('Connected to your MongoDB')
})

// view engine setup
app.set('views', path.join(__dirname, '../views'));
app.set('view engine', 'ejs');

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, '../public')));
app.use(express.static(path.join(__dirname, '../node_modules')));

// lets the nav bar know which page is open so it can highlight the active link
app.use((req, res, next) => {
  res.locals.currentUrl = req.originalUrl.split('?')[0];
  next();
});
// date helpers for the views (dates are stored as date-only)
app.locals.formatDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-CA', { timeZone: 'EST', year: 'numeric', month: 'short', day: 'numeric' }) : '';
app.locals.inputDate = (d) =>
  d ? new Date(d).toISOString().slice(0, 10) : '';

app.use('/', indexRouter);
app.use('/workouts', workoutsRouter); // created /workouts

// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.title = 'Error'; // used by the error page
  res.locals.status = err.status || 500; // used by the error page
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.render('error');
});

module.exports = app;