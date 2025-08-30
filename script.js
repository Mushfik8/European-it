document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contactForm");
  const submitBtn = form.querySelector('button[type="submit"]');
  const fields = ["name", "email", "phone", "address", "message"];
  const phoneRegex = /^01\d{9}$/;

  function showError(field, message) {
    const input = form[field];
    const errorEl = input.parentElement.querySelector(".error-message");
    input.classList.add("border-red-500", "ring-2", "ring-red-500");
    errorEl.textContent = message;
    errorEl.classList.remove("hidden");
  }

  function hideError(field) {
    const input = form[field];
    const errorEl = input.parentElement.querySelector(".error-message");
    input.classList.remove("border-red-500", "ring-2", "ring-red-500");
    errorEl.classList.add("hidden");
  }

  function validateField(field) {
    const input = form[field];
    const value = input.value.trim();
    let valid = true;

    if (!value) {
      showError(field, "This field is required.");
      valid = false;
    } else if (
      field === "email" &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)
    ) {
      showError(field, "Enter a valid email.");
      valid = false;
    } else if (field === "phone" && !phoneRegex.test(value)) {
      showError(field, "Phone must start with 01 and be 11 digits.");
      valid = false;
    } else {
      hideError(field);
    }

    return valid;
  }

  function validateForm() {
    let allValid = true;
    fields.forEach((field) => {
      if (!validateField(field)) allValid = false;
    });
    submitBtn.disabled = !allValid;
    return allValid;
  }

  fields.forEach((field) => {
    const input = form[field];
    if (!input) return;

    input.addEventListener("input", () => {
      validateField(field);
      validateForm();
    });
    input.addEventListener("change", () => {
      validateField(field);
      validateForm();
    });
  });

  validateForm();

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (!validateForm()) {
      alert("Please fill in all fields correctly.");
      return;
    }

    const data = {};
    fields.forEach((field) => {
      data[field] = form[field].value.trim();
    });

    console.log("Form submitted:", data);
    alert("Thank you! Your message has been sent.");
    form.reset();
    validateForm();
  });
});






  function updateTime() {
    const now = new Date();
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    const dateString = now.toLocaleDateString(undefined, options);

    let hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12; 

    const timeString = `${hours}:${minutes.toString().padStart(2,'0')}:${seconds.toString().padStart(2,'0')} ${ampm}`;

    document.getElementById('live-time').textContent = `${dateString} — ${timeString}`;
  }

  setInterval(updateTime, 1000);
  updateTime(); 
