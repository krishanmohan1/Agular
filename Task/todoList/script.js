let input = document.querySelector("#input");
let btn = document.querySelector("#btn");
let list = document.querySelector("#list");

function addTask() {
    let inputData = input.value.trim();

    if (inputData === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    li.innerHTML = `
        ${inputData} 
        <div>
            <button class="deleteBtn">delete</button> 
            <button class="completeBtn">complete</button>
        </div>
    `;

    list.appendChild(li);

    input.value = ""; // clear input

    li.querySelector(".deleteBtn").addEventListener("click", () => {
        li.remove();
    });

    li.querySelector(".completeBtn").addEventListener("click", () => {
        li.style.textDecoration = "line-through";
    });
}

btn.addEventListener("click", addTask);

// Enter key support 🔥
input.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});