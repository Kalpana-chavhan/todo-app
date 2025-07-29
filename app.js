
let btn = document.querySelector("button");
let ul = document.querySelector("ul");
let input = document.querySelector("input");

const messageBox = document.createElement("p");
document.querySelector(".container").appendChild(messageBox);

messageBox.style.textAlign = "center";
messageBox.style.marginTop = "10px";
messageBox.style.fontWeight = "bold";

function showMessage(text, color) {
    messageBox.innerText = text;
    messageBox.style.color = color;
    setTimeout(() => {
        messageBox.innerText = "";
    }, 4000);
}

btn.addEventListener("click", function () {
    const task = input.value.trim();

    if (task === "") {
        showMessage("Please enter a task first.", "red");
        return;
    }

    let item = document.createElement("li");
    item.innerText = task;

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("Delete");

    item.appendChild(delBtn);
    ul.appendChild(item);
    input.value = "";

    showMessage("Task added successfully!", "green");
});

ul.addEventListener("click", function (event) {
    if (event.target.nodeName == "BUTTON") {
        let listItem = event.target.parentElement;
        listItem.remove();
        showMessage("Task deleted!", "orange");
    }
});

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");

    if (document.body.classList.contains("light-mode")) {
        themeBtn.innerText = "Switch to Dark Mode";
    } else {
        themeBtn.innerText = "Switch to Light Mode";
    }
});

