# StudyBuddy

A lightweight, front-end study organizer with classes, a study room timer, a calendar, and analytics. Data is stored locally in the browser using localStorage.

## Features

- Account flow with register and login screens
- Classes with file uploads (stored as data URLs in localStorage)
- Study Room Pomodoro-style timer with progress bar
- Study Calendar with upcoming events
- Analytics summary per class with progress indicators
- Home dashboard with quick stats and study tip

## Pages

- Home: html/index.html
- Classes: html/classes.html
- Class detail: html/class.html
- Study Room: html/studyroom.html
- Calendar: html/calendar.html
- Analytics: html/analytics.html
- Auth: html/login.html, html/register.html

## Run Locally

Option A: Python static server

1. From the project root, run:
   c:/python314/python.exe -m http.server 5500 --directory c:/Users/jasse/Desktop/studybuddyAi
2. Open:
   http://localhost:5500/html/index.html

Option B: Open directly

- Open html/index.html in your browser (some features may behave differently depending on browser file URL restrictions).

## Project Structure

assets/
css/
  style.css
html/
  analytics.html
  calendar.html
  class.html
  classes.html
  dashboard.html
  index.html
  login.html
  register.html
  studyroom.html
js/
  app.js

## Notes

- Data persists in localStorage. Use the Reset button to clear everything.
- File uploads are stored in localStorage and may be limited by browser storage quotas.

## License

Add your preferred license here.
