flatpickr("#date", {
  locale: "ko",
  dateFormat: "Y-m-d",
  minDate: "today",
});

const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const phoneInput = document.querySelector("#phone");
const typeSelect = document.querySelector("#type");
const dateInput = document.querySelector("#date");
const messageInput = document.querySelector("#message");
const successModal = document.querySelector("#success-modal");

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^[0-9-]+$/;

function showError(input, msgId, message) {
  input.classList.add("error");
  document.querySelector(msgId).textContent = message;
}

function clearError(input, msgId) {
  input.classList.remove("error");
  document.querySelector(msgId).textContent = "";
}

document.querySelector("#submit-btn").addEventListener("click", function () {
  let isValid = true;

  if (nameInput.value === "") {
    showError(nameInput, "#name-error", "이름을 입력해 주세요.");
    isValid = false;
  } else {
    clearError(nameInput, "#name-error");
  }

  if (emailInput.value === "") {
    showError(emailInput, "#email-error", "이메일을 입력해 주세요.");
    isValid = false;
  } else if (!emailPattern.test(emailInput.value)) {
    showError(
      emailInput,
      "#email-error",
      "올바른 이메일 형식을 입력해 주세요.",
    );
    isValid = false;
  } else {
    clearError(emailInput, "#email-error");
  }

  if (phoneInput.value !== "" && !phonePattern.test(phoneInput.value)) {
    showError(phoneInput, "#phone-error", "숫자와 - 만 입력해 주세요.");
    isValid = false;
  } else {
    clearError(phoneInput, "#phone-error");
  }

  if (typeSelect.value === "") {
    showError(typeSelect, "#type-error", "문의 유형을 선택해 주세요.");
    isValid = false;
  } else {
    clearError(typeSelect, "#type-error");
  }

  if (messageInput.value === "") {
    showError(messageInput, "#message-error", "문의 내용을 입력해 주세요.");
    isValid = false;
  } else if (messageInput.value.length < 10) {
    showError(
      messageInput,
      "#message-error",
      "문의 내용을 10자 이상 입력해 주세요.",
    );
    isValid = false;
  } else {
    clearError(messageInput, "#message-error");
  }

  if (isValid) {
    successModal.classList.add("open");
  }
});

function closeSuccessModal() {
  successModal.classList.remove("open");
  nameInput.value = "";
  emailInput.value = "";
  phoneInput.value = "";
  typeSelect.value = "";
  dateInput.value = "";
  messageInput.value = "";
}

document
  .querySelector("#success-modal-close")
  .addEventListener("click", closeSuccessModal);
document
  .querySelector("#success-modal-ok")
  .addEventListener("click", closeSuccessModal);
