document.addEventListener("DOMContentLoaded", () => {
  const yearSpan = document.getElementById("year");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  const navToggle = document.querySelector(".navbar__toggle");
  const mobileNav = document.getElementById("nav-links");
  if (navToggle && mobileNav) {
    const setExpanded = (expanded) => {
      navToggle.setAttribute("aria-expanded", expanded ? "true" : "false");
      mobileNav.hidden = !expanded;
    };

    navToggle.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      setExpanded(!expanded);
    });

    mobileNav.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setExpanded(false));
    });
  }

  const slider = document.querySelector("[data-slider]");
  if (slider) {
    const track = slider.querySelector(".slider__track");
    const slides = Array.from(slider.querySelectorAll(".slider__slide"));
    const prevBtn = slider.querySelector("[data-prev]");
    const nextBtn = slider.querySelector("[data-next]");
    const dotsWrap = slider.querySelector("[data-dots]");

    let index = 0;
    const dots = [];

    const renderDots = () => {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = "";
      slides.forEach((_, i) => {
        const b = document.createElement("button");
        b.type = "button";
        b.className = "slider__dot";
        b.setAttribute("aria-label", `انتقال إلى رأي رقم ${i + 1}`);
        b.addEventListener("click", () => goTo(i));
        dotsWrap.appendChild(b);
        dots.push(b);
      });
    };

    const update = () => {
      if (!track) return;
      track.style.transform = `translateX(${index * 100}%)`;
      dots.forEach((d, i) => d.setAttribute("aria-current", i === index ? "true" : "false"));
    };

    const goTo = (i) => {
      index = (i + slides.length) % slides.length;
      update();
    };

    renderDots();
    update();

    prevBtn?.addEventListener("click", () => goTo(index - 1));
    nextBtn?.addEventListener("click", () => goTo(index + 1));

    let timer = window.setInterval(() => goTo(index + 1), 6500);
    slider.addEventListener("mouseenter", () => window.clearInterval(timer));
    slider.addEventListener("mouseleave", () => {
      timer = window.setInterval(() => goTo(index + 1), 6500);
    });
  }

  const form = document.getElementById("booking-form");
  const successMessage = document.getElementById("booking-success");
  const errorMessage = document.getElementById("booking-error");
  const submitBtn = document.querySelector("[data-submit]");

  if (form && successMessage) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      successMessage.hidden = true;
      if (errorMessage) errorMessage.hidden = true;

      const requiredFields = ["name", "phone", "service"];
      let valid = true;

      requiredFields.forEach((id) => {
        const field = document.getElementById(id);
        if (!field) return;
        if (!field.value.trim()) {
          field.classList.add("field-error");
          valid = false;
        } else {
          field.classList.remove("field-error");
        }
      });

      if (!valid) return;

      const action = form.getAttribute("action") || "api/book.php";
      const method = (form.getAttribute("method") || "POST").toUpperCase();
      const fd = new FormData(form);

      try {
        if (submitBtn) submitBtn.disabled = true;

        const res = await fetch(action, {
          method,
          body: fd,
          headers: { Accept: "application/json" },
        });

        const data = await res.json().catch(() => null);
        if (!res.ok || !data || data.ok !== true) {
          throw new Error("Request failed");
        }

        form.reset();
        successMessage.hidden = false;
        setTimeout(() => {
          successMessage.hidden = true;
        }, 5000);
      } catch {
        if (errorMessage) errorMessage.hidden = false;
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }
});

