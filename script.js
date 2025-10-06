const toggle = document.querySelector("#theme-toggle");
const body = document.body;

toggle.addEventListener("change", () => {
  body.classList.toggle("dark");
});
