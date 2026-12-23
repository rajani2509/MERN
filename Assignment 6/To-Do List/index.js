
function addTask() {

    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    // Check empty task
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create list item
    let li = document.createElement("li");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.innerText = task;
    span.className = "task-text";

    // Checkbox event
   checkbox.addEventListener("change", function() {

    if (checkbox.checked) {
        li.classList.add("completed");
    }
    else {
        li.classList.remove("completed");
    }

    updateCount();

});
    // Create delete button
    let deleteBtn = document.createElement("button");

    deleteBtn.innerText = "🗑";
    deleteBtn.className = "delete-btn";

    // Delete event
    deleteBtn.addEventListener("click", function() {

        li.remove();

        updateCount();

    });

    // Add elements to li
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add li to ul
    document.getElementById("taskList").appendChild(li);

    // Clear input
    input.value = "";

    updateCount();
}


// Function to update task count
function updateCount() {

    let total = document.querySelectorAll("#taskList li").length;

    let completed = 0;

    let checkboxes = document.querySelectorAll(
        "#taskList input[type='checkbox']"
    );

    checkboxes.forEach(function(checkbox) {

        if (checkbox.checked) {
            completed++;
        }

    });

    document.getElementById("totalTasks").innerText = total;

    document.getElementById("completedTasks").innerText = completed;

}