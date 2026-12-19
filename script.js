// Select form and display elements from the HTML
const gradeForm = document.getElementById("gradeForm");
const resetBtn = document.getElementById("resetBtn");
const printBtn = document.getElementById("printBtn");
const errorBox = document.getElementById("errorBox");

// Helper function to get performance status and CSS class from an average score
function getPerformanceStatus(average) {
  if (average >= 90) {
    return { label: "Excellent", className: "status-excellent" };
  } else if (average >= 80) {
    return { label: "Very Good", className: "status-very-good" };
  } else if (average >= 70) {
    return { label: "Good", className: "status-good" };
  } else if (average >= 50) {
    return { label: "Pass", className: "status-pass" };
  } else {
    return { label: "Fail", className: "status-fail" };
  }
}

// Helper function to show an error message
function showError(message) {
  errorBox.textContent = message;
  errorBox.hidden = false;
}

// Helper function to hide the error message
function clearError() {
  errorBox.textContent = "";
  errorBox.hidden = true;
}

// Validate a single subject grade (must not be empty, must be between 0 and 100)
function validateGrade(value, subjectName) {
  if (value.trim() === "") {
    return `${subjectName} grade is required.`;
  }

  const num = Number(value);
  if (Number.isNaN(num)) {
    return `${subjectName} grade must be a valid number.`;
  }
  if (num < 0 || num > 100) {
    return `${subjectName} grade must be between 0 and 100.`;
  }

  return null; // No error
}

// Handle form submission (Calculate Results)
gradeForm.addEventListener("submit", function (event) {
  event.preventDefault(); // Prevent page reload
  clearError();

  // Read student info
  const studentName = document.getElementById("studentName").value.trim();
  const studentId = document.getElementById("studentId").value.trim() || "N/A";
  const department = document.getElementById("department").value.trim() || "N/A";

  // Check required student name
  if (studentName === "") {
    showError("Please enter the student's full name.");
    return;
  }

  // Read subject grade inputs
  const subjects = [
    { name: "Mathematics", raw: document.getElementById("mathGrade").value, cellId: "tableMath", remarkId: "remarkMath" },
    { name: "Physics", raw: document.getElementById("physicsGrade").value, cellId: "tablePhysics", remarkId: "remarkPhysics" },
    { name: "Web Design", raw: document.getElementById("webGrade").value, cellId: "tableWeb", remarkId: "remarkWeb" },
    { name: "Cybersecurity", raw: document.getElementById("cyberGrade").value, cellId: "tableCyber", remarkId: "remarkCyber" }
  ];

  // Validate all four subject grades
  for (const subject of subjects) {
    const error = validateGrade(subject.raw, subject.name);
    if (error) {
      showError(error);
      return;
    }
    subject.score = Number(subject.raw);
  }

  // Calculate Total, Average, GPA, and CGPA
  const totalMarks = subjects.reduce((sum, item) => sum + item.score, 0);
  const average = totalMarks / subjects.length;

  // Beginner example formula: GPA = Average Percentage / 25
  const gpa = average / 25;
  const cgpa = gpa; // Single semester: CGPA equals GPA

  const performance = getPerformanceStatus(average);

  // Update Student Details in Dashboard
  document.getElementById("displayName").textContent = studentName;
  document.getElementById("displayId").textContent = studentId;
  document.getElementById("displayDept").textContent = department;
  document.getElementById("studentSummary").textContent = `Showing academic summary for ${studentName}.`;

  // Update Stat Cards
  document.getElementById("displayAverage").textContent = `${average.toFixed(2)}%`;
  document.getElementById("displayGpa").textContent = gpa.toFixed(2);
  document.getElementById("displayCgpa").textContent = cgpa.toFixed(2);

  // Update Subject Table
  for (const subject of subjects) {
    document.getElementById(subject.cellId).textContent = subject.score.toFixed(1);
    document.getElementById(subject.remarkId).textContent = getPerformanceStatus(subject.score).label;
  }

  document.getElementById("displayTotal").textContent = `${totalMarks.toFixed(1)} / 400`;
  document.getElementById("displayStatus").textContent = performance.label;

  // Update Status Badge
  const statusBadge = document.getElementById("statusBadge");
  statusBadge.textContent = performance.label;
  statusBadge.className = `status-pill ${performance.className}`;
});

// Handle Reset Form button
resetBtn.addEventListener("click", function () {
  gradeForm.reset();
  clearError();

  document.getElementById("displayName").textContent = "—";
  document.getElementById("displayId").textContent = "—";
  document.getElementById("displayDept").textContent = "—";
  document.getElementById("studentSummary").textContent = "Submit the form to view student results.";

  document.getElementById("displayAverage").textContent = "0.00%";
  document.getElementById("displayGpa").textContent = "0.00";
  document.getElementById("displayCgpa").textContent = "0.00";

  const cellIds = ["tableMath", "tablePhysics", "tableWeb", "tableCyber", "remarkMath", "remarkPhysics", "remarkWeb", "remarkCyber"];
  for (const id of cellIds) {
    document.getElementById(id).textContent = "—";
  }

  document.getElementById("displayTotal").textContent = "0 / 400";
  document.getElementById("displayStatus").textContent = "—";

  const statusBadge = document.getElementById("statusBadge");
  statusBadge.textContent = "Pending";
  statusBadge.className = "status-pill status-neutral";
});

// Handle Print Results button
printBtn.addEventListener("click", function () {
  window.print();
});

