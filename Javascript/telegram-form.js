// Javascript/telegram-form.js

document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("openModal");
  const modal = document.getElementById("modal");

  if (!btn) return;

  btn.addEventListener("click", async (e) => {
    // Не даём отработать другим обработчикам (например, из MW.js),
    // чтобы модалка показывалась только после успешной отправки.
    e.preventDefault();
    e.stopImmediatePropagation();

    const nameInput = document.getElementById("txtName");
    const phoneInput = document.getElementById("txtPhone");
    const autoInput = document.getElementById("txtAuto");
    const servicesInput = document.getElementById("txtServices");
    const consentCheckbox = document.querySelector("footer input[type='checkbox']");

    const name = nameInput ? nameInput.value.trim() : "";
    const phone = phoneInput ? phoneInput.value.trim() : "";
    const auto = autoInput ? autoInput.value.trim() : "";
    const services = servicesInput ? servicesInput.value.trim() : "";

    if (!name) {
      alert("Пожалуйста, укажите имя.");
      nameInput && nameInput.focus();
      return;
    }

    if (!phone) {
      alert("Пожалуйста, укажите телефон.");
      phoneInput && phoneInput.focus();
      return;
    }

    if (!consentCheckbox || !consentCheckbox.checked) {
      alert("Необходимо согласиться на обработку персональных данных.");
      return;
    }

    btn.disabled = true;
    const originalText = btn.textContent;
    btn.textContent = "Отправка...";

    try {
      const res = await fetch("/api/sendToTelegram", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          auto,
          services,
          page: window.location.pathname,
        }),
      });

      if (!res.ok) {
        throw new Error("Request failed");
      }

      const data = await res.json();

      if (data.ok) {
        // очищаем поля
        if (nameInput) nameInput.value = "";
        if (phoneInput) phoneInput.value = "";
        if (autoInput) autoInput.value = "";
        if (servicesInput) servicesInput.value = "";
        if (consentCheckbox) consentCheckbox.checked = false;

        // показываем модалку «Спасибо за обращение»
        if (modal) {
          modal.style.display = "block";
        } else {
          alert("Заявка отправлена! Мы свяжемся с вами.");
        }
      } else {
        console.error("Telegram send error:", data);
        alert("Ошибка при отправке. Попробуйте позже.");
      }
    } catch (err) {
      console.error(err);
      alert("Ошибка соединения. Попробуйте позже.");
    } finally {
      btn.disabled = false;
      btn.textContent = originalText;
    }
  });
});
