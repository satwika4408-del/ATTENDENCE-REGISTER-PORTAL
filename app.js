import { state, subscribe } from "./state.js";
import { render } from "./render.js";
import { EmployeeList } from "./employeelist.js";
import "./control.js";

const root = document.getElementById("app");

function App() {
  return `
    ${EmployeeList(state.employees)}
  `;
}

function updateUI() {
  render(App(), root);
}

subscribe(updateUI);
updateUI();