// contact.js
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const successMsg = document.getElementById("contact-success");
  const errorMsg = document.getElementById("contact-error");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !message) {
      errorMsg.textContent = "جميع الحقول مطلوبة.";
      errorMsg.hidden = false;
      successMsg.hidden = true;
      return;
    }

    // تحقق من تنسيق البريد الإلكتروني البسيط
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      errorMsg.textContent = "الرجاء إدخال بريد إلكتروني صالح.";
      errorMsg.hidden = false;
      successMsg.hidden = true;
      return;
    }

    // بعد التحقق، نظهر رسالة نجاح
    errorMsg.hidden = true;
    successMsg.hidden = false;

    // إعادة تعيين النموذج
    form.reset();
  });
});