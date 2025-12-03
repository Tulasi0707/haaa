const API_URL = "http://localhost:4000";

// Load tasks when page opens
async function loadTasks() {
  try {
    const res = await fetch(`${API_URL}/tasks`);
    const tasks = await res.json();

    document.getElementById("taskList").innerHTML = tasks
      .map(
        (t) => `
        <li>
          ${t.task} - <b>${t.mood}</b>
          <button onclick="deleteTask(${t.id})">X</button>
        </li>
      `
      )
      .join("");
  } catch (error) {
    console.error("Error fetching tasks:", error);
  }
}

loadTasks();

// Add a new task
async function addTask() {
  const task = document.getElementById("task").value;
  const mood = document.getElementById("mood").value;

  if (!task.trim()) {
    alert("Please enter a task!");
    return;
  }

  try {
    await fetch(`${API_URL}/task`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task, mood }),
    });

    loadTasks(); // refresh list
    document.getElementById("task").value = "";
  } catch (error) {
    console.error("Error adding task:", error);
  }
}

// Delete a task
async function deleteTask(id) {
  try {
    await fetch(`${API_URL}/task/${id}`, { method: "DELETE" });
    loadTasks();
  } catch (error) {
    console.error("Error deleting task:", error);
  }
}
