# Task Tracker CLI

A simple command line app to track and manage your to-do list. Built with Node.js using only built-in modules. Tasks are stored in a local JSON file.

## Features
- Add, update and delete tasks
- Mark tasks as in progress or done
- List all tasks, or filter by status (todo, in-progress, done)
- Data saved in `tasks.json`, created automatically
- Handles invalid input and a damaged data file

## Requirements
- Node.js (LTS version)

## Installation
```
git clone https://github.com/DanishX01/task-tracker.git
cd task-tracker
```

## Usage
```
node task-cli.js add "Buy groceries"
node task-cli.js update 1 "Buy groceries and cook dinner"
node task-cli.js delete 1
node task-cli.js mark-in-progress 1
node task-cli.js mark-done 1
node task-cli.js list
node task-cli.js list todo
node task-cli.js list in-progress
node task-cli.js list done
```

## Task Properties
| Property | Description |
|---|---|
| id | Unique number for the task |
| description | Short text describing the task |
| status | todo, in-progress or done |
| createdAt | Date and time the task was created |
| updatedAt | Date and time of the last change |

## What I Learned
- Reading command line arguments with `process.argv`
- Reading and writing JSON files with the `fs` module
- Handling errors and edge cases
- Using Git and GitHub

## Author
Danish K