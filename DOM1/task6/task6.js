// 6. Show/Hide Paragraph
// Task:

// When the button is clicked:

// If the paragraph is visible, hide it (e.g. display: none) and change button text to "Show".
// If it is hidden, show it and change button text back to "Hide".

const hideParagraph = () => {
  const para = document.querySelector("#secret-text");
  const btn = document.querySelector("#toggle-text-btn");

  para.classList.toggle("hidden");

if (para.classList.contains("hidden")) {
    btn.textContent = "Show";

} else{
    btn.textContent = "Hide";
}
};

const button = document.querySelector("#toggle-text-btn");
button.addEventListener("click", hideParagraph);