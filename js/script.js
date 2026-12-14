const menuBtn = document.getElementById("menuBtn");
const primaryNav = document.getElementById("primaryNav");
const specialBtn = document.getElementById("specialBtn");
const welcomeMessage = document.getElementById("welcomeMessage");
const addButtons = document.querySelectorAll(".btn-add");
const selectionNotice = document.getElementById("selectionNotice");
const enquiryForm = document.getElementById("enquiryForm");
const formStatus = document.getElementById("formStatus");
const yearSpan = document.getElementById("year");

const selectedItems = [];

const kitchenNotes = [
  "Fresh batch alert: Kandi & Karam Podi and Ragi Laddoos were freshly prepared today!",
  "Tip: Store pickles and karam podis in dry airtight jars away from direct sunlight.",
  "Looking for a gift box? Mix your favorite sweets, crispy snacks, pickles, and podis."
];

let noteIndex = 0;

window.addEventListener("DOMContentLoaded", function () {
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
});

if (menuBtn && primaryNav) {
  menuBtn.addEventListener("click", function () {
    const isOpen = primaryNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

if (specialBtn && welcomeMessage) {
  specialBtn.addEventListener("click", function () {
    welcomeMessage.textContent = kitchenNotes[noteIndex];
    noteIndex = (noteIndex + 1) % kitchenNotes.length;
  });
}

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const itemName = button.getAttribute("data-item");
    if (itemName) {
      selectedItems.push(itemName);
    }

    if (selectionNotice) {
      selectionNotice.textContent =
        "Added (" + selectedItems.length + "): " + selectedItems.join(", ");
    }

    const messageField = document.getElementById("customerMessage");
    if (messageField && selectedItems.length > 0) {
      messageField.value = "Interested in: " + selectedItems.join(", ");
    }
  });
});

if (enquiryForm && formStatus) {
  enquiryForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();
    const email = document.getElementById("customerEmail").value.trim();
    const message = document.getElementById("customerMessage").value.trim();

    if (name === "" || email === "" || message === "") {
      formStatus.textContent = "Please fill in your name, email, and message.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      formStatus.textContent = "Please enter a valid email address.";
      return;
    }

    formStatus.textContent =
      "Thank you, " + name + "! Your enquiry for SanovaDelight has been noted locally (no backend message sent).";
    enquiryForm.reset();
    selectedItems.length = 0;
  });
}