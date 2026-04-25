import { state, setState } from "./state.js";

// Add Employee
window.addEmployee = function () {
  const name = prompt("Enter Name:");
  if (!name) return;

  const newEmp = {
    id: Date.now(),
    name,
    score: 50,
    present: true
  };

  setState({
    employees: [...state.employees, newEmp]
  });
};

// Update Score (fixed to use id)
window.updateScore = function (id) {
  const newScore = prompt("Enter New Score:");
  if (newScore === null) return;

  const updated = state.employees.map(emp =>
    emp.id === id
      ? { ...emp, score: Number(newScore) }
      : emp
  );

  setState({ employees: updated });
};

// Edit Name
window.editEmployee = function (id) {
  const name = prompt("Enter new name:");
  if (!name) return;

  const updated = state.employees.map(emp =>
    emp.id === id
      ? { ...emp, name }
      : emp
  );

  setState({ employees: updated });
};

// Attendance
window.toggleAttendance = function (id) {
  const updated = state.employees.map(emp =>
    emp.id === id
      ? { ...emp, present: !emp.present }
      : emp
  );

  setState({ employees: updated });
};

// Delete
window.deleteEmployee = function (id) {
  const updatedEmployees = state.employees.filter(emp => emp.id !== id);

  setState({
    employees: updatedEmployees
  });
};

// Download PDF
window.downloadPDF = function () {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();

  doc.text("Employee Report", 14, 10);

  const tableData = state.employees.map(emp => [
    emp.id,
    emp.name,
    emp.score,
    emp.present ? "Present" : "Absent"
  ]);

  doc.autoTable({
    head: [["ID", "Name", "Score", "Attendance"]],
    body: tableData
  });

  doc.save("employees.pdf");
};