const increase = document.getElementById("increase");
const decrease = document.getElementById("decrease");
const reset = document.getElementById("reset");
const theme = document.getElementById("theme");
const main = document.getElementById("main");
const counter = document.getElementById("counter");

let value = 0;

decrease.addEventListener("click", (event) => {
  counter.textContent = --value;
});

increase.addEventListener("click", (event) => {
  counter.textContent = ++value;
});

reset.addEventListener("click", (event) => {
  counter.textContent = 0;
  value = 0;
});

theme.addEventListener("click", (event) => {
  if (main.classList.contains("dark")) {
    main.classList.remove("dark");
    main.classList.add("light");
    theme.textContent = "Switch to Dark Mode";
  } else {
    main.classList.remove("light");
    main.classList.add("dark");
    theme.textContent = "Switch to Light Mode";
  }
});

console.log("hello");
