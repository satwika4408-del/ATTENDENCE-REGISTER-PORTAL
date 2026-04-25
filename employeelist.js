export function EmployeeList(employees) {
  return `
    <table>
      <thead>
        <tr>
          <th>ID</th>
          <th>Name</th>
          <th>Score</th>
          <th>Attendance</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
        ${employees.map(emp => `
          <tr>
            <td>${emp.id}</td>
            <td>${emp.name}</td>
            <td>${emp.score}</td>
            <td>
              <button onclick="toggleAttendance(${emp.id})">
                ${emp.present ? "Present" : "Absent"}
              </button>
            </td>
            <td>
              <button onclick="editEmployee(${emp.id})">Edit Name</button>
              <button onclick="updateScore(${emp.id})">Edit Score</button>
              <button onclick="deleteEmployee(${emp.id})">Delete</button>
            </td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  `;
}