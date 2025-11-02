const input = document.querySelector("#item-input");
const button = document.getElementById("add-btn");
const list = document.querySelector("#item-list");
button.addEventListener("click", function () {
  const text = input.value; // get what user typed
  if (text !== "") {
    const li = document.createElement("li");
    li.textContent = text;
    list.appendChild(li);
    input.value = ""; // clear the input
  }
});
