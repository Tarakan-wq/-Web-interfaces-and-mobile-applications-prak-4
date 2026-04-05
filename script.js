document.addEventListener("DOMContentLoaded", () => {
    const startLearningBtn = document.getElementById("startLearningBtn");
    const contactsSection = document.getElementById("contacts");

    const feedbackForm = document.getElementById("feedbackForm");
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");

    const nameError = document.getElementById("nameError");
    const emailError = document.getElementById("emailError");
    const messageError = document.getElementById("messageError");

    const successMessage = document.getElementById("successMessage");
    const clearBtn = document.getElementById("clearBtn");
    const applicationList = document.getElementById("applicationList");
    const charCounter = document.getElementById("charCounter");

    const navLinks = document.querySelectorAll(".nav a");
    const revealElements = document.querySelectorAll(".reveal");
    const nav = document.querySelector(".nav");

    const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const MAX_MESSAGE_LENGTH = 200;

    function showError(input, errorElement, message) {
        input.classList.add("input-error");
        errorElement.textContent = message;
    }

    function clearError(input, errorElement) {
        input.classList.remove("input-error");
        errorElement.textContent = "";
    }

    function validateName() {
        const value = nameInput.value.trim();

        if (value === "") {
            showError(nameInput, nameError, "Будь ласка, введіть ім’я.");
            return false;
        }

        if (value.length < 2) {
            showError(nameInput, nameError, "Ім’я повинно містити щонайменше 2 символи.");
            return false;
        }

        clearError(nameInput, nameError);
        return true;
    }

    function validateEmail() {
        const value = emailInput.value.trim();

        if (value === "") {
            showError(emailInput, emailError, "Будь ласка, введіть email.");
            return false;
        }

        if (!EMAIL_PATTERN.test(value)) {
            showError(emailInput, emailError, "Введіть коректний email.");
            return false;
        }

        clearError(emailInput, emailError);
        return true;
    }

    function validateMessage() {
        const value = messageInput.value.trim();

        if (value === "") {
            showError(messageInput, messageError, "Будь ласка, введіть повідомлення.");
            return false;
        }

        if (value.length < 10) {
            showError(messageInput, messageError, "Повідомлення має містити щонайменше 10 символів.");
            return false;
        }

        if (value.length > MAX_MESSAGE_LENGTH) {
            showError(messageInput, messageError, "Повідомлення не повинно перевищувати 200 символів.");
            return false;
        }

        clearError(messageInput, messageError);
        return true;
    }

    function updateCounter() {
        const currentLength = messageInput.value.length;
        charCounter.textContent = `${currentLength} / ${MAX_MESSAGE_LENGTH}`;
    }

    function resetFormState() {
        clearError(nameInput, nameError);
        clearError(emailInput, emailError);
        clearError(messageInput, messageError);
        successMessage.textContent = "";
        updateCounter();
    }

    function addApplicationToList(name, email, message) {
        const emptyState = applicationList.querySelector(".empty-state");
        if (emptyState) {
            emptyState.remove();
        }

        const listItem = document.createElement("li");
        listItem.classList.add("application-item");

        listItem.innerHTML = `
            <h3>Нова заявка</h3>
            <p><strong>Ім’я:</strong> ${name}</p>
            <p><strong>Email:</strong> ${email}</p>
            <p><strong>Повідомлення:</strong> ${message}</p>
        `;

        applicationList.prepend(listItem);
    }

    function smoothScrollToSection(targetSection, activeLink = null) {
        if (!targetSection) return;

        if (activeLink) {
            navLinks.forEach(link => link.classList.remove("active-link"));
            activeLink.classList.add("active-link");
        }

        const navHeight = nav.offsetHeight;
        const targetPosition = targetSection.offsetTop - navHeight - 12;

        window.scrollTo({
            top: targetPosition,
            behavior: "smooth"
        });

        setTimeout(() => {
            targetSection.classList.add("section-focus");

            setTimeout(() => {
                targetSection.classList.remove("section-focus");
            }, 1200);
        }, 500);
    }

    startLearningBtn.addEventListener("click", () => {
        smoothScrollToSection(contactsSection);
    });

    navLinks.forEach(link => {
        link.addEventListener("click", (event) => {
            event.preventDefault();

            const targetId = link.getAttribute("href");
            const targetSection = document.querySelector(targetId);

            smoothScrollToSection(targetSection, link);
        });
    });

    nameInput.addEventListener("input", validateName);
    emailInput.addEventListener("input", validateEmail);

    messageInput.addEventListener("input", () => {
        if (messageInput.value.length > MAX_MESSAGE_LENGTH) {
            messageInput.value = messageInput.value.slice(0, MAX_MESSAGE_LENGTH);
        }

        updateCounter();
        validateMessage();
    });

    clearBtn.addEventListener("click", () => {
        feedbackForm.reset();
        resetFormState();
    });

    feedbackForm.addEventListener("submit", (event) => {
        event.preventDefault();

        const isNameValid = validateName();
        const isEmailValid = validateEmail();
        const isMessageValid = validateMessage();

        if (isNameValid && isEmailValid && isMessageValid) {
            const nameValue = nameInput.value.trim();
            const emailValue = emailInput.value.trim();
            const messageValue = messageInput.value.trim();

            addApplicationToList(nameValue, emailValue, messageValue);

            successMessage.textContent = "Форму успішно відправлено. Заявку додано до списку.";

            feedbackForm.reset();
            clearError(nameInput, nameError);
            clearError(emailInput, emailError);
            clearError(messageInput, messageError);
            updateCounter();
        } else {
            successMessage.textContent = "";
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
            }
        });
    }, {
        threshold: 0.2
    });

    revealElements.forEach(element => {
        observer.observe(element);
    });

    updateCounter();
});