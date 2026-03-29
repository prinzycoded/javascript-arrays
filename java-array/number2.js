function printstudentscores() {
    // Array of students with their scores
let students = [
  { name: "Emma", scores: [70, 80, 72] },
  { name: "David", scores: [85, 90, 88] },
  { name: "Success", scores: [60, 75, 70] },
  { name: "Chidi", scores: [95, 92, 98] },
  { name: "Prince", scores: [80, 85, 82] }
];

let highestAverage = 0;
let topStudent = "";

// Loop through each student
for (let i = 0; i < students.length; i++) {
  let total = 0;

  // Calculate total score
  for (let j = 0; j < students[i].scores.length; j++) {
    total += students[i].scores[j];
  }

  // Calculate average
  let average = Math.round(total / students[i].scores.length);

  // Print student's average
  console.log(students[i].name + "'s average is " + average);

  // Track highest average
  if (average > highestAverage) {
    highestAverage = average;
    topStudent = students[i].name;
  }
}

// Print student with highest average
console.log("Top student:", topStudent);
}
printstudentscores();