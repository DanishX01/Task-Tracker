const fs = require("fs");
const FILE = "tasks.json";
function loadTasks() {
    if (!fs.existsSync(FILE)) {
        fs.writeFileSync(FILE, "[]");
    }
    const data = fs.readFileSync(FILE, "utf-8");
    return JSON.parse(data);
}
function saveTasks(tasks) {
    fs.writeFileSync(FILE, JSON.stringify(tasks, null, 2));
}
function addTask(description) {
    const tasks = loadTasks();

    const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
    const now = new Date().toISOString();

    const task = {
        id: newId,
        description: description,
        status: "todo",
        createdAt: now,
        updatedAt: now,
    };

    tasks.push(task);
    saveTasks(tasks);
    console.log(`Task added successfully (ID: ${newId})`);
}
function listTasks(filter) {
    const tasks = loadTasks();

    const filtered = filter ? tasks.filter((t) => t.status === filter) : tasks;

    if (filtered.length === 0) {
        console.log("No tasks found.");
        return;
    }

    filtered.forEach((t) => {
        console.log(`[${t.id}] ${t.description} (${t.status})`);
    });
}
const command = process.argv[2];
const input = process.argv[3];

if (command === "add") {
    if (!input) {
        console.log('Please give a description. Example: node task-cli.js add "Buy groceries"');
    } else {
        addTask(input);
    }
} else if (command === "list") {
    const validFilters = ["todo", "in-progress", "done"];
    if (input && !validFilters.includes(input)) {
        console.log("Invalid filter. Use: todo, in-progress or done.");
    } else {
        listTasks(input);
    }
} else {
    console.log("Unknown command.");
}