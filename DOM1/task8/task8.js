// 8. Live Character Counter

// Task:

// Listen to the input event on the textarea.
// On every change, update #char-count with the current number of characters in the textarea (value.length).

const textarea = document.querySelector("#message");
const counter = document.querySelector("#char-count");

textarea.addEventListener("input", () => {      //input = event = veiksmas
  counter.textContent = textarea.value.length;   //textContent = property = savybe
});



//counter.textContent - atnaujina teksta
//textarea.value.length - skaiciuoja simbolius


