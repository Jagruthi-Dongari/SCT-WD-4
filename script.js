// Get DOM elements
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const tasklist = document.getElementById("tasklist");

// Add event listener to Add button
addBtn.addEventListener("click", addTask);

// Function to add a new task
function addTask() {
    const text = taskInput.value.trim();
    if (text === "") return; // Prevent empty tasks

    // Create list item
    const li = document.createElement("li");
    li.className = "task";

    // Checkbox for completion
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.addEventListener("change", () => {
        li.classList.toggle("completed", checkbox.checked);
    });

    // Task text
    const span = document.createElement("span");
    span.textContent = text;

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "✎";
    editBtn.className = "edit";
    editBtn.onclick = () => editTask(span);

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "✖";
    deleteBtn.className = "delete";
    deleteBtn.onclick = () => li.remove();

    // Append elements
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    tasklist.appendChild(li);

    // Clear input
    taskInput.value = "";
}

// Edit task function
function editTask(span) {
    const newText = prompt("Edit task:", span.textContent);
    if (newText !== null && newText.trim() !== "") {
        span.textContent = newText.trim();
    }
}