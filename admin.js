// const sections = {
//     dashboard: document.getElementById("dashboardSection"),
//     students: document.getElementById("studentsSection"),
//     attendance: document.getElementById("attendanceSection"),
//     analytics: document.getElementById("analyticsSection"),
//     reports: document.getElementById("reportsSection"),
//     notifications: document.getElementById("notificationsSection"),
//     settings: document.getElementById("settingsSection")
// };


// const menuItems = {
//     dashboard: document.getElementById("dashboardMenu"),
//     students: document.getElementById("studentsMenu"),
//     attendance: document.getElementById("attendanceMenu"),
//     analytics: document.getElementById("analyticsMenu"),
//     reports: document.getElementById("reportsMenu"),
//     notifications: document.getElementById("notificationsMenu"),
//     settings: document.getElementById("settingsMenu")
// };


// function showSection(sectionName) {

//     // Sabhi sections hide karo
//     Object.values(sections).forEach(section => {
//         section.style.display = "none";
//     });


//     // Sabhi sidebar buttons se active remove karo
//     Object.values(menuItems).forEach(menu => {
//         menu.classList.remove("active");
//     });


//     // Selected section show karo
//     sections[sectionName].style.display = "block";


//     // Selected sidebar button active karo
//     menuItems[sectionName].classList.add("active");
// }


// /* Dashboard */

// menuItems.dashboard.addEventListener("click", function(event) {

//     event.preventDefault();

//     showSection("dashboard");

// });


// /* Students */

// menuItems.students.addEventListener("click", function(event) {

//     event.preventDefault();

//     showSection("students");

// });


// /* Attendance */

// menuItems.attendance.addEventListener("click", function(event) {

//     event.preventDefault();

//     showSection("attendance");

// });


// /* Analytics */

// menuItems.analytics.addEventListener("click", function(event) {

//     event.preventDefault();

//     showSection("analytics");

// });


// /* Reports */

// menuItems.reports.addEventListener("click", function(event) {

//     event.preventDefault();

//     showSection("reports");

// });


// /* Notifications */

// menuItems.notifications.addEventListener("click", function(event) {

//     event.preventDefault();

//     showSection("notifications");

// });


// /* Settings */

// menuItems.settings.addEventListener("click", function(event) {

//     event.preventDefault();

//     showSection("settings");

// });


// /* Page load hone par Dashboard show */

// showSection("dashboard");

// /* =================================
//    STUDENT MANAGEMENT
// ================================= */


// let students = [

//     {
//         id: 1,
//         name: "Rahul Sharma",
//         roll: "CS101",
//         email: "rahul@gmail.com",
//         className: "CSE-A",
//         section: "A",
//         attendance: 68
//     },

//     {
//         id: 2,
//         name: "Anjali Patel",
//         roll: "CS115",
//         email: "anjali@gmail.com",
//         className: "CSE-B",
//         section: "B",
//         attendance: 72
//     },

//     {
//         id: 3,
//         name: "Arjun Kumar",
//         roll: "CS124",
//         email: "arjun@gmail.com",
//         className: "CSE-A",
//         section: "A",
//         attendance: 74
//     }

// ];


// let editingStudentId = null;


// /* Get Elements */

// const studentTableBody =
//     document.getElementById("studentTableBody");

// const studentSearch =
//     document.getElementById("studentSearch");

// const classFilter =
//     document.getElementById("classFilter");

// const studentModal =
//     document.getElementById("studentModal");

// const studentForm =
//     document.getElementById("studentForm");

// const openAddStudent =
//     document.getElementById("openAddStudent");

// const closeStudentModal =
//     document.getElementById("closeStudentModal");

// const cancelStudent =
//     document.getElementById("cancelStudent");

// const modalTitle =
//     document.getElementById("modalTitle");

// const saveStudent =
//     document.getElementById("saveStudent");

// const studentCount =
//     document.getElementById("studentCount");


// /* Form Inputs */

// const studentName =
//     document.getElementById("studentName");

// const studentRoll =
//     document.getElementById("studentRoll");

// const studentEmail =
//     document.getElementById("studentEmail");

// const studentClass =
//     document.getElementById("studentClass");

// const studentSection =
//     document.getElementById("studentSection");


// /* =================================
//    DISPLAY STUDENTS
// ================================= */

// function displayStudents(list = students) {

//     studentTableBody.innerHTML = "";

//     studentCount.textContent =
//         list.length + " Students";


//     if (list.length === 0) {

//         studentTableBody.innerHTML = `
//             <tr>
//                 <td colspan="7" style="text-align:center;">
//                     No students found
//                 </td>
//             </tr>
//         `;

//         return;
//     }


//     list.forEach(student => {

//         const row = document.createElement("tr");

//         row.innerHTML = `

//             <td>${student.name}</td>

//             <td>${student.roll}</td>

//             <td>${student.email}</td>

//             <td>${student.className}</td>

//             <td>${student.section}</td>

//             <td>${student.attendance}%</td>

//             <td>

//                 <button
//                     class="view-student"
//                     onclick="viewStudent(${student.id})">
//                     View
//                 </button>

//                 <button
//                     class="edit-student"
//                     onclick="editStudent(${student.id})">
//                     Edit
//                 </button>

//                 <button
//                     class="delete-student"
//                     onclick="deleteStudent(${student.id})">
//                     Delete
//                 </button>

//             </td>

//         `;

//         studentTableBody.appendChild(row);

//     });

// }


// /* =================================
//    OPEN ADD STUDENT
// ================================= */

// openAddStudent.addEventListener("click", function () {

//     editingStudentId = null;

//     modalTitle.textContent = "Add Student";

//     saveStudent.textContent = "Add Student";

//     studentForm.reset();

//     studentModal.style.display = "flex";

// });


// /* =================================
//    CLOSE MODAL
// ================================= */

// function closeModal() {

//     studentModal.style.display = "none";

//     studentForm.reset();

//     editingStudentId = null;

// }


// closeStudentModal.addEventListener(
//     "click",
//     closeModal
// );


// cancelStudent.addEventListener(
//     "click",
//     closeModal
// );


// /* =================================
//    ADD / EDIT STUDENT
// ================================= */

// studentForm.addEventListener("submit", function (event) {

//     event.preventDefault();


//     const studentData = {

//         name: studentName.value.trim(),

//         roll: studentRoll.value.trim(),

//         email: studentEmail.value.trim(),

//         className: studentClass.value,

//         section: studentSection.value

//     };


//     /* EDIT */

//     if (editingStudentId !== null) {

//         const student =
//             students.find(
//                 s => s.id === editingStudentId
//             );


//         student.name =
//             studentData.name;

//         student.roll =
//             studentData.roll;

//         student.email =
//             studentData.email;

//         student.className =
//             studentData.className;

//         student.section =
//             studentData.section;

//     }


//     /* ADD */

//     else {

//         const newStudent = {

//             id: Date.now(),

//             name: studentData.name,

//             roll: studentData.roll,

//             email: studentData.email,

//             className: studentData.className,

//             section: studentData.section,

//             attendance: 0

//         };


//         students.push(newStudent);


//     }


//     displayStudents();

//     closeModal();

// });
// /* =================================
//    ATTENDANCE FILTER
// ================================= */

// const attendanceSearch =
//     document.getElementById("attendanceStudentSearch");

// const attendanceClassFilter =
//     document.getElementById("attendanceClassFilter");

// const attendanceSubjectFilter =
//     document.getElementById("attendanceSubjectFilter");

// const attendanceDateFilter =
//     document.getElementById("attendanceDateFilter");

// const attendanceTableBody =
//     document.getElementById("attendanceTableBody");


// /* Get all attendance rows */

// const attendanceRows =
//     Array.from(
//         attendanceTableBody.querySelectorAll("tr")
//     );


// /* Filter Function */

// function filterAttendance() {

//     const searchValue =
//         attendanceSearch.value
//         .toLowerCase()
//         .trim();

//     const selectedClass =
//         attendanceClassFilter.value;

//     const selectedSubject =
//         attendanceSubjectFilter.value;

//     const selectedDate =
//         attendanceDateFilter.value;


//     attendanceRows.forEach(row => {

//         const cells =
//             row.querySelectorAll("td");


//         const studentName =
//             cells[0].textContent
//             .toLowerCase();

//         const rollNumber =
//             cells[1].textContent
//             .toLowerCase();

//         const subject =
//             cells[2].textContent;

//         const className =
//             cells[3].textContent;

//         const date =
//             cells[4].textContent;


//         /* Search */

//         const matchesSearch =
//             studentName.includes(searchValue) ||
//             rollNumber.includes(searchValue);


//         /* Class */

//         const matchesClass =
//             selectedClass === "all" ||
//             className === selectedClass;


//         /* Subject */

//         const matchesSubject =
//             selectedSubject === "all" ||
//             subject === selectedSubject;


//         /* Date */

//         let matchesDate = true;


//         if (selectedDate !== "") {

//             const selectedDateObject =
//                 new Date(selectedDate);

//             const day =
//                 String(
//                     selectedDateObject.getDate()
//                 ).padStart(2, "0");

//             const month =
//                 selectedDateObject.toLocaleString(
//                     "en-US",
//                     { month: "short" }
//                 );

//             const year =
//                 selectedDateObject.getFullYear();


//             const formattedDate =
//                 `${day} ${month} ${year}`;


//             matchesDate =
//                 date === formattedDate;

//         }


//         /* Show / Hide */

//         if (
//             matchesSearch &&
//             matchesClass &&
//             matchesSubject &&
//             matchesDate
//         ) {

//             row.style.display = "";

//         } else {

//             row.style.display = "none";

//         }

//     });

// }


// /* Search */

// attendanceSearch.addEventListener(
//     "input",
//     filterAttendance
// );


// /* Class */

// attendanceClassFilter.addEventListener(
//     "change",
//     filterAttendance
// );


// /* Subject */

// attendanceSubjectFilter.addEventListener(
//     "change",
//     filterAttendance
// );


// /* Date */

// attendanceDateFilter.addEventListener(
//     "change",
//     filterAttendance
// );


// /* =================================
//    EDIT STUDENT
// ================================= */

// function editStudent(id) {

//     const student =
//         students.find(
//             s => s.id === id
//         );


//     if (!student) return;


//     editingStudentId = id;


//     modalTitle.textContent =
//         "Edit Student";

//     saveStudent.textContent =
//         "Save Changes";


//     studentName.value =
//         student.name;

//     studentRoll.value =
//         student.roll;

//     studentEmail.value =
//         student.email;

//     studentClass.value =
//         student.className;

//     studentSection.value =
//         student.section;


//     studentModal.style.display =
//         "flex";

// }


// /* =================================
//    DELETE STUDENT
// ================================= */

// let studentToDelete = null;

// const deleteModal =
//     document.getElementById("deleteModal");

// const cancelDelete =
//     document.getElementById("cancelDelete");

// const confirmDelete =
//     document.getElementById("confirmDelete");

// const deleteMessage =
//     document.getElementById("deleteMessage");


// function deleteStudent(id) {

//     const student =
//         students.find(s => s.id === id);

//     if (!student) return;

//     studentToDelete = id;

//     deleteMessage.textContent =
//         `Are you sure you want to delete ${student.name}?`;

//     deleteModal.style.display = "flex";
// }

// confirmDelete.addEventListener("click", function () {

//     if (studentToDelete === null) return;

//     students =
//         students.filter(
//             student => student.id !== studentToDelete
//         );

//     displayStudents();

//     studentToDelete = null;

//     deleteModal.style.display = "none";
// });
// cancelDelete.addEventListener("click", function () {

//     studentToDelete = null;

//     deleteModal.style.display = "none";

// });



// /* =================================
//    VIEW STUDENT
// ================================= */

// function viewStudent(id) {

//     const student =
//         students.find(
//             s => s.id === id
//         );


//     if (!student) return;


//     alert(

//         "Student Details\n\n" +

//         "Name: " + student.name + "\n" +

//         "Roll No: " + student.roll + "\n" +

//         "Email: " + student.email + "\n" +

//         "Class: " + student.className + "\n" +

//         "Section: " + student.section + "\n" +

//         "Attendance: " + student.attendance + "%"

//     );

// }


// /* =================================
//    SEARCH
// ================================= */

// studentSearch.addEventListener(
//     "input",
//     filterStudents
// );


// /* =================================
//    CLASS FILTER
// ================================= */

// classFilter.addEventListener(
//     "change",
//     filterStudents
// );


// /* =================================
//    SEARCH + FILTER
// ================================= */

// function filterStudents() {

//     const searchValue =
//         studentSearch.value
//         .toLowerCase()
//         .trim();


//     const selectedClass =
//         classFilter.value;


//     const filteredStudents =
//         students.filter(student => {

//             const matchesSearch =

//                 student.name
//                 .toLowerCase()
//                 .includes(searchValue)

//                 ||

//                 student.roll
//                 .toLowerCase()
//                 .includes(searchValue);


//             const matchesClass =

//                 selectedClass === "all"

//                 ||

//                 student.className === selectedClass;


//             return (
//                 matchesSearch &&
//                 matchesClass
//             );

//         });


//     displayStudents(
//         filteredStudents
//     );

// }


// /* =================================
//    INITIAL LOAD
// ================================= */

// displayStudents();



const sections = {
    dashboard: document.getElementById("dashboardSection"),
    students: document.getElementById("studentsSection"),
    attendance: document.getElementById("attendanceSection"),
    analytics: document.getElementById("analyticsSection"),
    reports: document.getElementById("reportsSection"),
    notifications: document.getElementById("notificationsSection"),
    settings: document.getElementById("settingsSection")
};


const menuItems = {
    dashboard: document.getElementById("dashboardMenu"),
    students: document.getElementById("studentsMenu"),
    attendance: document.getElementById("attendanceMenu"),
    analytics: document.getElementById("analyticsMenu"),
    reports: document.getElementById("reportsMenu"),
    notifications: document.getElementById("notificationsMenu"),
    settings: document.getElementById("settingsMenu")
};


function showSection(sectionName) {

    // Sabhi sections hide karo
    Object.values(sections).forEach(section => {
        section.style.display = "none";
    });


    // Sabhi sidebar buttons se active remove karo
    Object.values(menuItems).forEach(menu => {
        menu.classList.remove("active");
    });


    // Selected section show karo
    sections[sectionName].style.display = "block";


    // Selected sidebar button active karo
    menuItems[sectionName].classList.add("active");
}


/* Dashboard */

menuItems.dashboard.addEventListener("click", function(event) {

    event.preventDefault();

    showSection("dashboard");

});


/* Students */

menuItems.students.addEventListener("click", function(event) {

    event.preventDefault();

    showSection("students");

});


/* Attendance */

menuItems.attendance.addEventListener("click", function(event) {

    event.preventDefault();

    showSection("attendance");

});


/* Analytics */

menuItems.analytics.addEventListener("click", function(event) {

    event.preventDefault();

    showSection("analytics");

});


/* Reports */

menuItems.reports.addEventListener("click", function(event) {

    event.preventDefault();

    showSection("reports");

});


/* Notifications */

menuItems.notifications.addEventListener("click", function(event) {

    event.preventDefault();

    showSection("notifications");

});


/* Settings */

menuItems.settings.addEventListener("click", function(event) {

    event.preventDefault();

    showSection("settings");

});


/* Page load hone par Dashboard show */

showSection("dashboard");

/* =================================
   STUDENT MANAGEMENT
================================= */


let students = [

    {
        id: 1,
        name: "Rahul Sharma",
        roll: "CS101",
        email: "rahul@gmail.com",
        className: "CSE-A",
        section: "A",
        attendance: 68
    },

    {
        id: 2,
        name: "Anjali Patel",
        roll: "CS115",
        email: "anjali@gmail.com",
        className: "CSE-B",
        section: "B",
        attendance: 72
    },

    {
        id: 3,
        name: "Arjun Kumar",
        roll: "CS124",
        email: "arjun@gmail.com",
        className: "CSE-A",
        section: "A",
        attendance: 74
    }

];


let editingStudentId = null;


/* Get Elements */

const studentTableBody =
    document.getElementById("studentTableBody");

const studentSearch =
    document.getElementById("studentSearch");

const classFilter =
    document.getElementById("classFilter");

const studentModal =
    document.getElementById("studentModal");

const studentForm =
    document.getElementById("studentForm");

const openAddStudent =
    document.getElementById("openAddStudent");

const closeStudentModal =
    document.getElementById("closeStudentModal");

const cancelStudent =
    document.getElementById("cancelStudent");

const modalTitle =
    document.getElementById("modalTitle");

const saveStudent =
    document.getElementById("saveStudent");

const studentCount =
    document.getElementById("studentCount");


/* Form Inputs */

const studentName =
    document.getElementById("studentName");

const studentRoll =
    document.getElementById("studentRoll");

const studentEmail =
    document.getElementById("studentEmail");

const studentClass =
    document.getElementById("studentClass");

const studentSection =
    document.getElementById("studentSection");


/* =================================
   DISPLAY STUDENTS
================================= */

function displayStudents(list = students) {

    studentTableBody.innerHTML = "";

    studentCount.textContent =
        list.length + " Students";


    if (list.length === 0) {

        studentTableBody.innerHTML = `
            <tr>
                <td colspan="7" style="text-align:center;">
                    No students found
                </td>
            </tr>
        `;

        return;
    }


    list.forEach(student => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${student.name}</td>

            <td>${student.roll}</td>

            <td>${student.email}</td>

            <td>${student.className}</td>

            <td>${student.section}</td>

            <td>${student.attendance}%</td>

            <td>

                <button
                    class="view-student"
                    onclick="viewStudent(${student.id})">
                    View
                </button>

                <button
                    class="edit-student"
                    onclick="editStudent(${student.id})">
                    Edit
                </button>

                <button
                    class="delete-student"
                    onclick="deleteStudent(${student.id})">
                    Delete
                </button>

            </td>

        `;

        studentTableBody.appendChild(row);

    });

}


/* =================================
   OPEN ADD STUDENT
================================= */

openAddStudent.addEventListener("click", function () {

    editingStudentId = null;

    modalTitle.textContent = "Add Student";

    saveStudent.textContent = "Add Student";

    studentForm.reset();

    studentModal.style.display = "flex";

});


/* =================================
   CLOSE MODAL
================================= */

function closeModal() {

    studentModal.style.display = "none";

    studentForm.reset();

    editingStudentId = null;

}


closeStudentModal.addEventListener(
    "click",
    closeModal
);


cancelStudent.addEventListener(
    "click",
    closeModal
);


/* =================================
   ADD / EDIT STUDENT
================================= */

studentForm.addEventListener("submit", function (event) {

    event.preventDefault();


    const studentData = {

        name: studentName.value.trim(),

        roll: studentRoll.value.trim(),

        email: studentEmail.value.trim(),

        className: studentClass.value,

        section: studentSection.value

    };


    /* EDIT */

    if (editingStudentId !== null) {

        const student =
            students.find(
                s => s.id === editingStudentId
            );


        student.name =
            studentData.name;

        student.roll =
            studentData.roll;

        student.email =
            studentData.email;

        student.className =
            studentData.className;

        student.section =
            studentData.section;

    }


    /* ADD */

    else {

        const newStudent = {

            id: Date.now(),

            name: studentData.name,

            roll: studentData.roll,

            email: studentData.email,

            className: studentData.className,

            section: studentData.section,

            attendance: 0

        };


        students.push(newStudent);


    }


    displayStudents();

    closeModal();

});
/* =================================
   ATTENDANCE FILTER
================================= */

const attendanceSearch =
    document.getElementById("attendanceStudentSearch");

const attendanceClassFilter =
    document.getElementById("attendanceClassFilter");

const attendanceSubjectFilter =
    document.getElementById("attendanceSubjectFilter");

const attendanceDateFilter =
    document.getElementById("attendanceDateFilter");

const attendanceTableBody =
    document.getElementById("attendanceTableBody");


/* Get all attendance rows */

const attendanceRows = () =>
    Array.from(
        attendanceTableBody.querySelectorAll("tr")
    );


/* Filter Function */

function filterAttendance() {

    const searchValue =
        attendanceSearch.value
        .toLowerCase()
        .trim();

    const selectedClass =
        attendanceClassFilter.value;

    const selectedSubject =
        attendanceSubjectFilter.value;

    const selectedDate =
        attendanceDateFilter.value;


    attendanceRows().forEach(row => {

        const cells =
            row.querySelectorAll("td");


        const studentName =
            cells[0].textContent
            .toLowerCase();

        const rollNumber =
            cells[1].textContent
            .toLowerCase();

        const subject =
            cells[2].textContent;

        const className =
            cells[3].textContent;

        const date =
            cells[4].textContent;


        /* Search */

        const matchesSearch =
            studentName.includes(searchValue) ||
            rollNumber.includes(searchValue);


        /* Class */

        const matchesClass =
            selectedClass === "all" ||
            className === selectedClass;


        /* Subject */

        const matchesSubject =
            selectedSubject === "all" ||
            subject === selectedSubject;


        /* Date */

        let matchesDate = true;


        if (selectedDate !== "") {

            const selectedDateObject =
                new Date(selectedDate);

            const day =
                String(
                    selectedDateObject.getDate()
                ).padStart(2, "0");

            const month =
                selectedDateObject.toLocaleString(
                    "en-US",
                    { month: "short" }
                );

            const year =
                selectedDateObject.getFullYear();


            const formattedDate =
                `${day} ${month} ${year}`;


            matchesDate =
                date === formattedDate;

        }


        /* Show / Hide */

        if (
            matchesSearch &&
            matchesClass &&
            matchesSubject &&
            matchesDate
        ) {

            row.style.display = "";

        } else {

            row.style.display = "none";

        }

    });

}


/* Search */

attendanceSearch.addEventListener(
    "input",
    filterAttendance
);


/* Class */

attendanceClassFilter.addEventListener(
    "change",
    filterAttendance
);


/* Subject */

attendanceSubjectFilter.addEventListener(
    "change",
    filterAttendance
);


/* Date */

attendanceDateFilter.addEventListener(
    "change",
    filterAttendance
);

filterAttendance();


/* =================================
   EDIT STUDENT
================================= */

function editStudent(id) {

    const student =
        students.find(
            s => s.id === id
        );


    if (!student) return;


    editingStudentId = id;


    modalTitle.textContent =
        "Edit Student";

    saveStudent.textContent =
        "Save Changes";


    studentName.value =
        student.name;

    studentRoll.value =
        student.roll;

    studentEmail.value =
        student.email;

    studentClass.value =
        student.className;

    studentSection.value =
        student.section;


    studentModal.style.display =
        "flex";

}


/* =================================
   DELETE STUDENT
================================= */

let studentToDelete = null;

const deleteModal =
    document.getElementById("deleteModal");

const cancelDelete =
    document.getElementById("cancelDelete");

const confirmDelete =
    document.getElementById("confirmDelete");

const deleteMessage =
    document.getElementById("deleteMessage");


function deleteStudent(id) {

    const student =
        students.find(s => s.id === id);

    if (!student) return;

    studentToDelete = id;

    deleteMessage.textContent =
        `Are you sure you want to delete ${student.name}?`;

    deleteModal.style.display = "flex";
}

confirmDelete.addEventListener("click", function () {

    if (studentToDelete === null) return;

    students =
        students.filter(
            student => student.id !== studentToDelete
        );

    displayStudents();

    studentToDelete = null;

    deleteModal.style.display = "none";
});
cancelDelete.addEventListener("click", function () {

    studentToDelete = null;

    deleteModal.style.display = "none";

});



/* =================================
   VIEW STUDENT
================================= */

const viewStudentModal =
    document.getElementById("viewStudentModal");

const closeViewModal =
    document.getElementById("closeViewModal");

const viewStudentDetails =
    document.getElementById("viewStudentDetails");

function viewStudent(id) {

    const student =
        students.find(s => s.id === id);

    if (!student) return;

    viewStudentDetails.innerHTML = `
        <p><strong>Name:</strong> ${student.name}</p>
        <p><strong>Roll No:</strong> ${student.roll}</p>
        <p><strong>Email:</strong> ${student.email}</p>
        <p><strong>Class:</strong> ${student.className}</p>
        <p><strong>Section:</strong> ${student.section}</p>
        <p><strong>Attendance:</strong> ${student.attendance}%</p>
    `;

    viewStudentModal.style.display = "flex";
}

viewStudentModal.addEventListener("click", function(event) {
    if (event.target === viewStudentModal) {
        viewStudentModal.style.display = "none";
    }
});

closeViewModal.addEventListener("click", function() {
    viewStudentModal.style.display = "none";
});


/* =================================
   SEARCH
================================= */

studentSearch.addEventListener(
    "input",
    filterStudents
);


/* =================================
   CLASS FILTER
================================= */

classFilter.addEventListener(
    "change",
    filterStudents
);


/* =================================
   SEARCH + FILTER
================================= */

function filterStudents() {

    const searchValue =
        studentSearch.value
        .toLowerCase()
        .trim();


    const selectedClass =
        classFilter.value;


    const filteredStudents =
        students.filter(student => {

            const matchesSearch =

                student.name
                .toLowerCase()
                .includes(searchValue)

                ||

                student.roll
                .toLowerCase()
                .includes(searchValue);


            const matchesClass =

                selectedClass === "all"

                ||

                student.className === selectedClass;


            return (
                matchesSearch &&
                matchesClass
            );

        });


    displayStudents(
        filteredStudents
    );

}


/* =================================
   INITIAL LOAD
================================= */

displayStudents();