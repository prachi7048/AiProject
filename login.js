const adminBtn = document.getElementById("adminBtn");
const studentBtn = document.getElementById("studentBtn");
const teacherBtn = document.getElementById("teacherBtn");

const emailInput = document.querySelector('input[name="email"]');
const passwordInput = document.querySelector('input[name="password"]');

let selectedRole = "";


// Admin button
adminBtn.addEventListener("click", function () {

    selectedRole = "Admin";

    // Previous information clear
    emailInput.value = "";
    passwordInput.value = "";

    // Admin active
    adminBtn.style.backgroundColor = "#f012ad";
    adminBtn.style.color = "white";

    // Student inactive
    studentBtn.style.backgroundColor = "#f1eef0";
    studentBtn.style.color = "black";
});


// Student button
studentBtn.addEventListener("click", function () {

    selectedRole = "Student";

    // Previous information clear
    emailInput.value = "";
    passwordInput.value = "";

    // Student active
    studentBtn.style.backgroundColor = "#f012ad";
    studentBtn.style.color = "white";

    // Admin inactive
    adminBtn.style.backgroundColor = "#f1eef0";
    adminBtn.style.color = "black";
});

// Teacher button
teacherBtn.addEventListener("click", function () {

    selectedRole = "Teacher";

    // Previous information clear
    emailInput.value = "";
    passwordInput.value = "";

    // Teacher active
    teacherBtn.style.backgroundColor = "#f012ad";
    teacherBtn.style.color = "white";

    // Admin inactive
    adminBtn.style.backgroundColor = "#f1eef0";
    adminBtn.style.color = "black";
});

  adminBtn = document.getElementById("adminBtn");

adminBtn.addEventListener("click", function () {

    window.location.href = "admin.html";

});  