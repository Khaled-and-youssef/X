// booking.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("booking-form");
  const errorMsg = document.getElementById("booking-error");
  const successMsg = document.getElementById("booking-success");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    errorMsg.hidden = true;
    successMsg.hidden = true;

    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const service = form.service.value;
    const date = form.date.value;
    const time = form.time.value;

    // تحقق من الحقول المطلوبة
    if (!name || !phone || !service) {
      errorMsg.textContent = "من فضلك أكمل الحقول المطلوبة.";
      errorMsg.hidden = false;
      return;
    }

    // إرسال البيانات (مثال استخدام fetch)
    const formData = new FormData(form);

    fetch(form.action, {
      method: "POST",
      body: formData
    })
    .then(res => res.ok ? res.json() : Promise.reject(res))
    .then(data => {
      form.reset();
      successMsg.hidden = false;
    })
    .catch(err => {
      errorMsg.textContent = "حصلت مشكلة أثناء الإرسال. جرّب مرة ثانية.";
      errorMsg.hidden = false;
    });
  });
});