function printemployees() {
  // Array of employees
let employees = [
  { name: "Emeka", role: "Developer", salary: 150000 },
  { name: "Ada", role: "Designer", salary: 120000 },
  { name: "John", role: "Developer", salary: 130000 },
  { name: "Grace", role: "Manager", salary: 200000 },
  { name: "Paul", role: "Developer", salary: 90000 }
];

let totalSalary = 0;
let lowestSalaryEmployee = employees[0];

// Loop through employees
for (let i = 0; i < employees.length; i++) {
  let emp = employees[i];

  // Print Developers
  if (emp.role === "Developer") {
    console.log(emp.name + " is a Developer");
  }

  // Add to total salary
  totalSalary += emp.salary;

  // Find lowest salary
  if (emp.salary < lowestSalaryEmployee.salary) {
    lowestSalaryEmployee = emp;
  }
}

// Print total salary bill
console.log("Total Salary Bill: ₦" + totalSalary);

// Print employee with lowest salary
console.log(
  "Lowest Paid Employee: " +
    lowestSalaryEmployee.name +
    " (₦" +
    lowestSalaryEmployee.salary +
    ")"
);

}
printemployees();