# JavaScript Course Final Project – Professional Todo List App

## Features
- Add todos with a title, description, and optional due date; input is validated to block empty titles and the fields clear after saving
- Mark complete with a checkbox; rows toggle strikethrough/green styling and persist across refreshes via localStorage
- Delete todos with a trash button and instantly rerender the list
- Edit descriptions with the Edit button (prompt-based) to correct or refine tasks without recreating them
- Filter view with the All/Completed/Active selector and sort by added date or due date
- Due date support shows both creation and target dates; overdue items highlight in red while pending
- Keyboard Enter shortcut adds a todo when focus is on the form, and an empty-state alert appears when no tasks exist

## Bonus items covered
- Edit existing todo text (description) without deleting
- Due dates with sorting and overdue highlighting for at-a-glance prioritization

## What I learned
- Using immutable updates with map, and filter to keep state predictable
- Building DOM nodes with `createElement` instead of innerHTML to avoid brittle markup updates
- Persisting UI state with `localStorage` and JSON serialization
- Wiring event listeners for clicks, selects, and keyboard entry to keep the UI responsive
- Basic date handling for formatting, sorting, and detecting overdue work

## How to run or deploy
- Open `index.html` in any modern browser (Bootstrap and Font Awesome load via CDN)
- For GitHub Pages: push this folder to a `js-todo-list-final` repo, enable Pages on the main branch, and link it in this README
