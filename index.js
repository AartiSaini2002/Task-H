// Task H – Tailwind JavaScript
// Handles validation, error messages, age check, and table row creation

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("userForm");
  const tableBody = document.querySelector("#dataTable tbody");

  const fields = {
    fullName: document.getElementById("fullName"),
    email: document.getElementById("email"),
    phone: document.getElementById("phone"),
    birth: document.getElementById("birth"),
    terms: document.getElementById("terms")
  };

  const errors = {
    fullName: document.getElementById("err-fullName"),
    email: document.getElementById("err-email"),
    phone: document.getElementById("err-phone"),
    birth: document.getElementById("err-birth"),
    terms: document.getElementById("err-terms")
  };

  const successMsg = document.getElementById("successMsg");

  /** Clear error messages */
  function clearErrors() {
    Object.values(errors).forEach(err => err.textContent = "");
    successMsg.textContent = "";
  }

  /** Set error message */
  function setError(field, message) {
    errors[field].textContent = message;
  }

  /** Validate full name: at least 2 words */
  function validateName(name) {
    return /^[A-Za-zÀ-ÖØ-öø-ÿ]+(?: [A-Za-zÀ-ÖØ-öø-ÿ]+)+$/.test(name);
  }

  /** Validate email */
  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /** Validate Finnish phone */
  function validatePhone(number) {
    return /^(\+358|0)\s?\d{7,12}$/.test(number);
  }

  /** Calculate age to validate 18+ */
  function calculateAge(dateString) {
    const birth = new Date(dateString);
    const today = new Date();

    let age = today.getFullYear() - birth.getFullYear();
    const m = today.getMonth() - birth.getMonth();

    if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) {
      age--;
    }
    return age;
  }

  /** Main validation */
  function validateForm() {
    clearErrors();
    let valid = true;

    // Full Name
    if (!fields.fullName.value.trim()) {
      setError("fullName", "Full name is required.");
      valid = false;
    } else if (!validateName(fields.fullName.value.trim())) {
      setError("fullName", "Enter first and last name.");
      valid = false;
    }

    // Email
    if (!fields.email.value.trim()) {
      setError("email", "Email is required.");
      valid = false;
    } else if (!validateEmail(fields.email.value.trim())) {
      setError("email", "Enter a valid email address.");
      valid = false;
    }

    // Phone
    if (!fields.phone.value.trim()) {
      setError("phone", "Phone number is required.");
      valid = false;
    } else if (!validatePhone(fields.phone.value.trim())) {
      setError("phone", "Enter a valid Finnish phone number.");
      valid = false;
    }

    // Birth date + age 18+
    if (!fields.birth.value) {
      setError("birth", "Birth date is required.");
      valid = false;
    } else {
      const age = calculateAge(fields.birth.value);
      if (age < 18) {
        setError("birth", "You must be at least 18 years old.");
        valid = false;
      }
    }

    // Terms
    if (!fields.terms.checked) {
      setError("terms", "You must accept the terms.");
      valid = false;
    }

    return valid;
  }

  /** Add new row to the table */
  function addTableRow() {
    const timestamp = new Date().toLocaleString();

    const row = document.createElement("tr");
    row.className = "hover:bg-slate-100";

    row.innerHTML = `
      <td class="px-4 py-2">${timestamp}</td>
      <td class="px-4 py-2">${fields.fullName.value.trim()}</td>
      <td class="px-4 py-2 whitespace-nowrap">${fields.email.value.trim()}</td>

      <td class="px-4 py-2">${fields.phone.value.trim()}</td>
      <td class="px-4 py-2">${fields.birth.value}</td>
      <td class="px-4 py-2">${fields.terms.checked ? "Yes" : "No"}</td>
    `;

    tableBody.appendChild(row);
  }
row.innerHTML = `
  <td class="px-4 py-2 whitespace-nowrap">${timestamp}</td>
  <td class="px-4 py-2 whitespace-nowrap">${fields.fullName.value.trim()}</td>
  <td class="px-4 py-2 whitespace-nowrap">${fields.email.value.trim()}</td>
  <td class="px-4 py-2 whitespace-nowrap">${fields.phone.value.trim()}</td>
  <td class="px-4 py-2 whitespace-nowrap">${fields.birth.value}</td>
  <td class="px-4 py-2 whitespace-nowrap">${fields.terms.checked ? "Yes" : "No"}</td>
`;

  /** Handle submit */
  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    addTableRow();

    successMsg.textContent = "Person added successfully!";
    successMsg.classList.add("text-green-700", "font-semibold");

    form.reset();
  });

  /** Clear button */
  form.addEventListener("reset", () => {
    clearErrors();
  });
});
