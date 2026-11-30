# PulseLog - Workout Tracker

A workout directory built with **Node.js, ExpressJS, MongoDB (Mongoose) and EJS**.
Log workouts, browse/search/filter them, edit them, and delete them (with a confirmation modal).

## Third-party styles & credits
| Resource | Source | Use |
|---|---|---|
| Bootstrap | https://getbootstrap.com | Layout, forms, navbar, modal (installed via npm) |
| Font Awesome Free | https://fontawesome.com | Icons (installed via npm) |

**Own CSS:** small custom touches (hover effects, spacing) written for this project in `public/Content/app.css`, on top of Bootstrap.

## Project structure
```
servers.js                     entry point
config/app.js, config/db.js    Express setup, DB config (reads .env)
models/workout.js              Mongoose schema
routes/                        URL -> controller mapping
controllers/                   CRUD logic
views/                         EJS templates (partials = shared header/nav/footer)
public/                        custom CSS + client JS
seed.js                        optional sample data
```

## Routes
| Method | URL | Action |
|---|---|---|
| GET | `/` | Splash page |
| GET | `/workouts` | List (search `?q=`, `?type=`, `?sort=`) |
| GET/POST | `/workouts/add` | Create |
| GET/POST | `/workouts/edit/:id` | Update |
| POST | `/workouts/delete/:id` | Delete |
