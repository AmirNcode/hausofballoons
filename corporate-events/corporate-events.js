const phoneDialog = document.querySelector("[data-phone-dialog]");
const openPhoneDialog = document.querySelector("[data-phone-dialog-open]");
const closePhoneDialog = document.querySelector("[data-phone-dialog-close]");
const phoneChoices = document.querySelector("[data-phone-choices]");
const phoneResult = document.querySelector("[data-phone-result]");
const phoneStatus = document.querySelector("[data-phone-status]");
const phoneLink = document.querySelector("[data-phone-link]");

function resetPhoneResult() {
  if (!phoneResult || !phoneStatus || !phoneLink) return;
  phoneResult.hidden = true;
  phoneStatus.textContent = "";
  phoneLink.textContent = "";
  phoneLink.removeAttribute("href");
}

function openDialog() {
  if (!phoneDialog) return;
  resetPhoneResult();

  if (typeof phoneDialog.showModal === "function") {
    phoneDialog.showModal();
  } else {
    phoneDialog.setAttribute("open", "");
  }
}

function closeDialog() {
  if (!phoneDialog) return;

  if (typeof phoneDialog.close === "function") {
    phoneDialog.close();
  } else {
    phoneDialog.removeAttribute("open");
  }
}

async function revealPhoneNumber(location) {
  if (!phoneResult || !phoneStatus || !phoneLink || !phoneChoices) return;

  const buttons = phoneChoices.querySelectorAll("button");
  buttons.forEach((button) => { button.disabled = true; });
  phoneResult.hidden = false;
  phoneStatus.textContent = "Loading your local team’s number…";
  phoneLink.hidden = true;

  try {
    const response = await fetch(`/.netlify/functions/phone-number?location=${encodeURIComponent(location)}`, {
      headers: { Accept: "application/json" },
    });
    if (!response.ok) throw new Error("Phone number request failed");

    const contact = await response.json();
    if (!contact.label || !contact.display || !contact.tel) throw new Error("Invalid phone number response");

    phoneStatus.textContent = `${contact.label} team`;
    phoneLink.href = `tel:${contact.tel}`;
    phoneLink.textContent = `Call ${contact.display}`;
    phoneLink.hidden = false;
  } catch {
    phoneStatus.textContent = "We couldn’t load that number right now. Please email us and we’ll get back to you shortly.";
  } finally {
    buttons.forEach((button) => { button.disabled = false; });
  }
}

openPhoneDialog?.addEventListener("click", openDialog);
closePhoneDialog?.addEventListener("click", closeDialog);

phoneDialog?.addEventListener("click", (event) => {
  if (event.target === phoneDialog) closeDialog();
});

phoneChoices?.addEventListener("click", (event) => {
  const button = event.target.closest("[data-phone-location]");
  if (!button || !phoneChoices.contains(button)) return;
  revealPhoneNumber(button.dataset.phoneLocation);
});
