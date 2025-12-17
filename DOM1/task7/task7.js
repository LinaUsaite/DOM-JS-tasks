// 7. Mouseover Highlight Box
// Task:

// When the mouse enters the box (mouseover), change its background color (e.g. yellow).
// When the mouse leaves the box (mouseout), remove the background color (return to original).


  
   const box = document.querySelector("#box");

box.addEventListener("mouseover", () => {
  box.style.backgroundColor = "yellow";
});

box.addEventListener("mouseout", () => {
  box.style.backgroundColor = "";
});


// box.addEventListener("mouseover", () => {
//   box.classList.add("highlight");
// });

// box.addEventListener("mouseout", () => {
//   box.classList.remove("highlight");
// });


