const toggle = document.querySelector(".navbar__toggle");
const links = document.querySelector(".navbar__links");

toggle.addEventListener("click", function () {
  links.classList.toggle("show");
});

document.getElementById("year").textContent = new Date().getFullYear();