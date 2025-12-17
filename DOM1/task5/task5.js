// 5. Change Image src and alt

// Task:

// When the button is clicked, change:

// the image src attribute to "img2.jpg",
// the alt attribute to "Second image".

const changeImg = () => {
  

const img = document.querySelector("#preview");

// if (img.src.includes("img1.png")) {
img.src = "/images/img2.jpeg";
img.alt = "Second image";
// } else {
    // img.src = "/images/img1.png";
    // img.alt = "First image";
// }
};

const myButton = document.querySelector("#change-img-btn");
myButton.addEventListener("click", changeImg);

