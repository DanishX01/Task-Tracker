const fs = require("fs");
const FILE = "tasks.json";
function loadTasks() {
    if (!fs.existsSync(FILE)) {
        fs.writeFileSync(FILE, "[]");
    }
    const data = fs.readFileSync(FILE, "utf8");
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
function updateTask(id, newDescription) {
    const tasks = loadTasks();
    const task = tasks.find((t) => t.id === id);

    if (!task) {
        console.log(`Task with ID ${id} not found.`);
        return;
    }

    task.description = newDescription;
    task.updatedAt = new Date().toISOString();
    saveTasks(tasks);
    console.log(`Task ${id} updated successfully.`);
}

function deleteTask(id) {
    const tasks = loadTasks();
    const remaining = tasks.filter((t) => t.id !== id);

    if (remaining.length === tasks.length) {
        console.log(`Task with ID ${id} not found.`);
        return;
    }

    saveTasks(remaining);
    console.log(`Task ${id} deleted successfully.`);
}
function markTask(id, status) {
    const tasks = loadTasks();
    const task = tasks.find((t) => t.id === id);

    if (!task) {
        console.log(`Task with ID ${id} not found.`);
        return;
    }

    task.status = status;
    task.updatedAt = new Date().toISOString();
    saveTasks(tasks);
    console.log(`Task ${id} marked as ${status}.`);
}
const command = process.argv[2];
const input = process.argv[3];
const extra = process.argv[4];

if (command === "add") {
    if (!input || input.trim() === "") {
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
} else if (command === "update") {
    const id = Number(input);
    if (!Number.isInteger(id) || !extra || extra.trim() === "") {
        console.log('Usage: node task-cli.js update <id> "new description"');
    } else {
        updateTask(id, extra);
    }
} else if (command === "delete") {
    const id = Number(input);
    if (!Number.isInteger(id)) {
        console.log("Usage: node task-cli.js delete <id>");
    } else {
        deleteTask(id);
    }
} else if (command === "mark-in-progress") {
    const id = Number(input);
    if (!Number.isInteger(id)) {
        console.log("Usage: node task-cli.js mark-in-progress <id>");
    } else {
        markTask(id, "in-progress");
    }
} else if (command === "mark-done") {
    const id = Number(input);
    if (!Number.isInteger(id)) {
        console.log("Usage: node task-cli.js mark-done <id>");
    } else {
        markTask(id, "done");
    }
} else {
    console.log("Unknown command.");
}