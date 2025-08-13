// Application Logic
let currentStudent = null;

// DOM Elements
const studentForm = document.getElementById('studentForm');
const saveBtn = document.getElementById('saveBtn');
const updateBtn = document.getElementById('updateBtn');
const resetBtn = document.getElementById('resetBtn');
const searchBtn = document.getElementById('searchBtn');
const editBtn = document.getElementById('editBtn');
const deleteBtn = document.getElementById('deleteBtn');
const getAllBtn = document.getElementById('getAllBtn');

// Form fields
const rollNoField = document.getElementById('rollNo');
const fullNameField = document.getElementById('fullName');
const classField = document.getElementById('class');
const emailField = document.getElementById('email');
const searchRollNoField = document.getElementById('searchRollNo');

// Display elements
const studentDetails = document.getElementById('studentDetails');
const detailsContent = document.getElementById('detailsContent');
const allStudentsSection = document.getElementById('allStudentsSection');
const studentsTableBody = document.getElementById('studentsTableBody');

// Event Listeners
saveBtn.addEventListener('click', saveStudent);
updateBtn.addEventListener('click', updateStudent);
resetBtn.addEventListener('click', resetForm);
searchBtn.addEventListener('click', searchStudent);
editBtn.addEventListener('click', editStudent);
deleteBtn.addEventListener('click', deleteStudent);
getAllBtn.addEventListener('click', getAllStudents);

// Roll number field event listener for auto-search
rollNoField.addEventListener('blur', function() {
    if (this.value.trim()) {
        checkStudentExists(this.value.trim());
    }
});

// Notification function
function showNotification(message, type = 'success') {
    const notification = document.getElementById('notification');
    notification.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 transition-all duration-300 ${
        type === 'success' ? 'bg-success text-white' : 
        type === 'error' ? 'bg-error text-white' : 
        'bg-warning text-white'
    }`;
    notification.textContent = message;
    notification.classList.remove('hidden');
    
    setTimeout(() => {
        notification.classList.add('hidden');
    }, 3000);
}

// Validate form data
function validateFormData() {
    const rollNo = rollNoField.value.trim();
    const fullName = fullNameField.value.trim();
    const className = classField.value.trim();
    const email = emailField.value.trim();
    
    if (!rollNo || !fullName || !className || !email) {
        showNotification('Please fill all fields', 'error');
        return false;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address', 'error');
        return false;
    }
    
    return { rollNo, fullName, class: className, email };
}

// Check if student exists (for roll number validation)
async function checkStudentExists(rollNo) {
    try {
        const jsonObj = { rollNo: rollNo };
        const reqObj = createGETByKeyRequest(connToken, dbName, relName, jsonObj);
        const response = await executeCommand(reqObj, jpdbIRL);
        
        if (response.status === 200) {
            // Student exists, enable update mode
            const studentData = JSON.parse(response.data).record;
            fillFormWithStudentData(studentData);
            enableUpdateMode();
        } else {
            // Student doesn't exist, enable save mode
            enableSaveMode();
        }
    } catch (error) {
        console.log('Student not found, enabling save mode');
        enableSaveMode();
    }
}

// Fill form with student data
function fillFormWithStudentData(student) {
    rollNoField.value = student.rollNo;
    fullNameField.value = student.fullName;
    classField.value = student.class;
    emailField.value = student.email;
    currentStudent = student;
}

// Enable update mode
function enableUpdateMode() {
    saveBtn.classList.add('hidden');
    updateBtn.classList.remove('hidden');
    rollNoField.readOnly = true;
    rollNoField.classList.add('bg-gray-100');
}

// Enable save mode
function enableSaveMode() {
    saveBtn.classList.remove('hidden');
    updateBtn.classList.add('hidden');
    rollNoField.readOnly = false;
    rollNoField.classList.remove('bg-gray-100');
    currentStudent = null;
}

// Save student
async function saveStudent() {
    const formData = validateFormData();
    if (!formData) return;
    
    try {
        const reqObj = createPUTRequest(connToken, formData, dbName, relName);
        const response = await executeCommand(reqObj, jpdbIML);
        
        if (response.status === 200) {
            showNotification('Student saved successfully!', 'success');
            resetForm();
        } else {
            showNotification('Failed to save student: ' + response.message, 'error');
        }
    } catch (error) {
        if (error.message.includes('400')) {
            showNotification('Student with this roll number already exists!', 'error');
        } else {
            showNotification('Error saving student: ' + error.message, 'error');
        }
    }
}

// Update student
async function updateStudent() {
    const formData = validateFormData();
    if (!formData) return;
    
    try {
        const reqObj = createUPDATERequest(connToken, formData, dbName, relName);
        const response = await executeCommand(reqObj, jpdbIML);
        
        if (response.status === 200) {
            showNotification('Student updated successfully!', 'success');
            resetForm();
        } else {
            showNotification('Failed to update student: ' + response.message, 'error');
        }
    } catch (error) {
        showNotification('Error updating student: ' + error.message, 'error');
    }
}

// Search student
async function searchStudent() {
    const rollNo = searchRollNoField.value.trim();
    if (!rollNo) {
        showNotification('Please enter roll number to search', 'warning');
        return;
    }
    
    try {
        const jsonObj = { rollNo: rollNo };
        const reqObj = createGETByKeyRequest(connToken, dbName, relName, jsonObj);
        const response = await executeCommand(reqObj, jpdbIRL);
        
        if (response.status === 200) {
            const student = JSON.parse(response.data).record;
            displayStudentDetails(student);
            currentStudent = student;
        } else {
            showNotification('Student not found', 'error');
            studentDetails.classList.add('hidden');
        }
    } catch (error) {
        showNotification('Student not found', 'error');
        studentDetails.classList.add('hidden');
    }
}

// Display student details
function displayStudentDetails(student) {
    detailsContent.innerHTML = `
        <div class="grid grid-cols-2 gap-2">
            <div><strong>Roll No:</strong> ${student.rollNo}</div>
            <div><strong>Name:</strong> ${student.fullName}</div>
            <div><strong>Class:</strong> ${student.class}</div>
            <div><strong>Email:</strong> ${student.email}</div>
        </div>
    `;
    studentDetails.classList.remove('hidden');
}

// Edit student
function editStudent() {
    if (currentStudent) {
        fillFormWithStudentData(currentStudent);
        enableUpdateMode();
        showNotification('Student loaded for editing', 'success');
    }
}

// Delete student
async function deleteStudent() {
    if (!currentStudent) return;
    
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }
    
    try {
        const jsonObj = { rollNo: currentStudent.rollNo };
        const reqObj = createREMOVERequest(connToken, jsonObj, dbName, relName);
        const response = await executeCommand(reqObj, jpdbIML);
        
        if (response.status === 200) {
            showNotification('Student deleted successfully!', 'success');
            studentDetails.classList.add('hidden');
            searchRollNoField.value = '';
            currentStudent = null;
        } else {
            showNotification('Failed to delete student: ' + response.message, 'error');
        }
    } catch (error) {
        showNotification('Error deleting student: ' + error.message, 'error');
    }
}

// Get all students
async function getAllStudents() {
    try {
        const reqObj = createGET_ALLRequest(connToken, dbName, relName);
        const response = await executeCommand(reqObj, jpdbIRL);
        
        if (response.status === 200) {
            const students = JSON.parse(response.data).records || [];
            displayAllStudents(students);
            allStudentsSection.classList.remove('hidden');
            showNotification(`Found ${students.length} students`, 'success');
        } else {
            showNotification('Failed to fetch students: ' + response.message, 'error');
        }
    } catch (error) {
        showNotification('Error fetching students: ' + error.message, 'error');
    }
}

// Display all students in table
function displayAllStudents(students) {
    studentsTableBody.innerHTML = '';
    
    if (students.length === 0) {
        studentsTableBody.innerHTML = `
            <tr>
                <td colspan="5" class="py-4 px-4 text-center text-gray-500">No students found</td>
            </tr>
        `;
        return;
    }
    
    students.forEach((student, index) => {
        const row = document.createElement('tr');
        row.className = 'hover:bg-gray-50 transition-colors duration-200';
        row.innerHTML = `
            <td class="py-3 px-4">${student.rollNo}</td>
            <td class="py-3 px-4">${student.fullName}</td>
            <td class="py-3 px-4">${student.class}</td>
            <td class="py-3 px-4">${student.email}</td>
            <td class="py-3 px-4">
                <button onclick="editStudentFromTable('${student.rollNo}')" 
                        class="bg-accent hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm mr-2 transition-colors duration-200">
                    Edit
                </button>
                <button onclick="deleteStudentFromTable('${student.rollNo}')" 
                        class="bg-error hover:bg-red-600 text-white px-3 py-1 rounded text-sm transition-colors duration-200">
                    Delete
                </button>
            </td>
        `;
        studentsTableBody.appendChild(row);
    });
}

// Edit student from table
window.editStudentFromTable = async function(rollNo) {
    try {
        const jsonObj = { rollNo: rollNo };
        const reqObj = createGETByKeyRequest(connToken, dbName, relName, jsonObj);
        const response = await executeCommand(reqObj, jpdbIRL);
        
        if (response.status === 200) {
            const student = JSON.parse(response.data).record;
            fillFormWithStudentData(student);
            enableUpdateMode();
            showNotification('Student loaded for editing', 'success');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    } catch (error) {
        showNotification('Error loading student: ' + error.message, 'error');
    }
};

// Delete student from table
window.deleteStudentFromTable = async function(rollNo) {
    if (!confirm('Are you sure you want to delete this student?')) {
        return;
    }
    
    try {
        const jsonObj = { rollNo: rollNo };
        const reqObj = createREMOVERequest(connToken, jsonObj, dbName, relName);
        const response = await executeCommand(reqObj, jpdbIML);
        
        if (response.status === 200) {
            showNotification('Student deleted successfully!', 'success');
            getAllStudents(); // Refresh the table
        } else {
            showNotification('Failed to delete student: ' + response.message, 'error');
        }
    } catch (error) {
        showNotification('Error deleting student: ' + error.message, 'error');
    }
};

// Reset form
function resetForm() {
    studentForm.reset();
    enableSaveMode();
    currentStudent = null;
    studentDetails.classList.add('hidden');
    searchRollNoField.value = '';
    allStudentsSection.classList.add('hidden');
}

// Initialize application
document.addEventListener('DOMContentLoaded', function() {
    resetForm();
    
    // Check if connection token is set
    if (connToken === 'YOUR_CONNECTION_TOKEN_HERE') {
        showNotification('Please update your JPDB connection token in js/jpdb-commons.js', 'warning');
    }
});