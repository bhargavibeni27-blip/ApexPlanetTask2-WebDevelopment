// --- 1. Form Validation ---
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    let isValid = true;

    const name = document.getElementById('name');
    const email = document.getElementById('email');

    // Name Validation
    if (name.value.trim() === "") {
        setError(name, "Name is required");
        isValid = false;
    } else {
        setSuccess(name);
    }

    // Email Validation (Regex)
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email.value)) {
        setError(email, "Enter a valid email address");
        isValid = false;
    } else {
        setSuccess(email);
    }

    if (isValid) alert("Form submitted successfully!");
});

function setError(input, message) {
    const field = input.parentElement;
    field.querySelector('.error-msg').innerText = message;
    input.style.borderColor = "red";
}

function setSuccess(input) {
    const field = input.parentElement;
    field.querySelector('.error-msg').innerText = "";
    input.style.borderColor = "#ddd";
}

// --- 2. Dynamic To-Do List ---
const todoInput = document.getElementById('todoInput');
const addBtn = document.getElementById('addBtn');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', () => {
    const taskText = todoInput.value.trim();
    if (taskText === "") return;

    // Create List Item
    const li = document.createElement('li');
    li.innerHTML = `
        <span>${taskText}</span>
        <span class="delete-btn">X</span>
    `;

    // Remove Task Event
    li.querySelector('.delete-btn').addEventListener('click', () => {
        li.remove();
    });

    taskList.appendChild(li);
    todoInput.value = ""; // Clear input
});