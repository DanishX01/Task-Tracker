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
const tasks = loadTasks();
console.log(tasks);