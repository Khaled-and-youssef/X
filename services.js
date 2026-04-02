const navLinks = document.querySelector(".navbar__links");

const menuBtn = document.createElement("button");
menuBtn.innerHTML = "☰";
menuBtn.classList.add("menu-btn");

document.querySelector(".navbar__inner").appendChild(menuBtn);

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.boxShadow = "0 4px 20px rgba(0,0,0,.15)";
  } else {
    navbar.style.boxShadow = "0 2px 15px rgba(0,0,0,.08)";
  }
});