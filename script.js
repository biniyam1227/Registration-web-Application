
const studentForm = document.getElementById("studentForm");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const courseInput = document.getElementById("course");
const studentTable = document.getElementById("studentTable");
const message = document.getElementById("message");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const formTitle = document.getElementById("formTitle");
// Store the ID of the student being edited
let editingStudentId = null;
async function loadStudents() {
    try {
        const response = await fetch("/students");
        const data = await response.json();
        studentTable.innerHTML = "";
        if (!data.students || data.students.length === 0) {
            studentTable.innerHTML = `
                <tr>
                    <td colspan="5">No students found</td>
                </tr>
            `;
            return;
        }
        data.students.forEach(student => {
            const row = document.createElement("tr");
            // Create table cells safely
            [
                student.id,
                student.fullname,
                student.email,
                student.course
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value ?? "";
                row.appendChild(cell);
            });
            // Create action buttons
            const actionCell = document.createElement("td");
            const editButton = document.createElement("button");
            editButton.textContent = "Update";
            editButton.className = "edit-btn";
            editButton.addEventListener("click", () => {
                editStudent(student);
            });
            const deleteButton = document.createElement("button");
            deleteButton.textContent = "Delete";
            deleteButton.className = "delete-btn";

            deleteButton.addEventListener("click", () => {
                deleteStudent(student.id);
            });

            actionCell.appendChild(editButton);
            actionCell.appendChild(deleteButton);
            row.appendChild(actionCell);
            studentTable.appendChild(row);
        });
    } catch (error) {
        console.error("Error loading students:", error);
        studentTable.innerHTML = `
            <tr>
                <td colspan="5">Unable to load students</td>
            </tr>
        `;
    }
}
// CREATE AND UPDATE STUDENT
studentForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    //create obeject to store student information
    const studentData = {
        fullname: fullnameInput.value.trim(),
        email: emailInput.value.trim(),
        course: courseInput.value.trim()
    };
    // Decide whether to CREATE or UPDATE
    const isEditing = editingStudentId !== null;
    const url = isEditing
        ? `/students/${editingStudentId}`
        : "/add-student";
    const method = isEditing ? "PUT" : "POST";
    try {
        const response = await fetch(url, {
            method: method,
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(studentData)
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || "Operation failed");
        }
        showMessage(data.message, "success");
        studentForm.reset();
        resetForm();
        // Refresh student table
        loadStudents();
    } catch (error) {
        showMessage(error.message, "error"); 
    formTitle.textContent = "Update Student Information";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;
    // Move page to the form
    studentForm.scrollIntoView({
        behavior: "smooth"
    });
}

// ===================================
// CANCEL UPDATE
// ===================================
cancelBtn.addEventListener("click", () => {
    studentForm.reset();
    resetForm();
});


// Reset form to registration mode
function resetForm() {
    editingStudentId = null;
    formTitle.textContent = "Register New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}
async function deleteStudent(id) {
    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );
    if (!confirmDelete) {
        return;
    }
    try {
        const response = await fetch(`/students/${id}`, {
            method: "DELETE"
        });
        const data = await response.json();
        if (!response.ok) {
            throw new Error(data.message || "Failed to delete student");
        }
        showMessage(data.message, "success");
        // Refresh table after deleting
        loadStudents();
    } catch (error) {
        showMessage(error.message, "error");
    }
}
function showMessage(text, type) {
    message.textContent = text;
    message.className = type;
}
loadStudents();
