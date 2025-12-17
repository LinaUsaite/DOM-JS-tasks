// 9. Simple Tab Switcher

const buttons = document.querySelectorAll(".tab-btn");
const tabs = document.querySelectorAll(".tab");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    // 1. Paslepiam visus tab
    tabs.forEach(tab => {
      tab.classList.remove("active");
    });

    // 2. Pasiimam, kurį tab rodyti
    const targetId = button.dataset.target;
    const targetTab = document.querySelector("#" + targetId);

    // 3. Parodom reikiamą tab
    targetTab.classList.add("active");
  });
});