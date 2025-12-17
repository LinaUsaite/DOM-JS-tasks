// 4. Add New List Item from Input
// Task:

// When the button is clicked:

// Read the value from the input.
// Create a new <li> element.
// Set its text to the input value.
// Append it to the #items list.
// Clear the input afterwards

const addItem = () => {
  

const input = document.querySelector("#item-input");//pasiimam input
const value = input.value;//nuskaitom teksta

const li = document.createElement("li");//sukuriam <li>
li.textContent = value; //idedam teksta

const list = document.querySelector("#items");
list.appendChild(li);//pridedam prie <ul>

input.value = "";

};

const myButton = document.querySelector("#add-item-btn");
myButton.addEventListener("click", addItem);
