const burger = document.querySelector(".burger");
const nav = document.querySelector("nav");
const openMenu = document.querySelector(".open-menu");

burger.addEventListener("click", burgerClick);
function burgerClick() {
  burger.classList.toggle("active");
  nav.classList.toggle("active");
}

openMenu.addEventListener("click", burgerClick);
