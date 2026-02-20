# Interactive Task Manager

## Project Description
A feature-rich task management application built using vanilla JavaScript.
This application allows users to add, edit, delete, and filter tasks with
data persistence using localStorage.

---

## Features
- Add new tasks
- Edit tasks (double click)
- Delete tasks
- Mark tasks as complete
- Filter tasks (All, Active, Completed)
- Task statistics display
- Dark/Light mode toggle
- Data persistence using localStorage

---

## Setup Instructions
1. Clone the repository
2. Open index.html in browser
3. Start adding tasks

No installation required.

---

## Code Structure
- app.js → Main logic
- storage.js → localStorage handling
- ui.js → UI rendering
- utils.js → Helper functions
- style.css → Main styling
- theme.css → Dark mode styling

---

## Technical Details
- Uses JavaScript arrays to manage tasks
- Uses Array methods (map, filter)
- DOM manipulation for dynamic updates
- localStorage for persistence
- Event handling for form and buttons

---

## Testing Evidence
- Added empty task → Validation alert shown
- Added multiple tasks → Stats updated
- Refresh page → Tasks persisted
- Filter buttons → Correct filtering
- Dark mode toggle → UI changes correctly