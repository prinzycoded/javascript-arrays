function printschoolname() {
    // School object
let school = {
  name: "Bright Future School",
  classes: [
    { name: "JSS1", students: 30 },
    { name: "JSS2", students: 25 },
    { name: "JSS3", students: 28 },
    { name: "SS1", students: 20 },
    { name: "SS2", students: 22 }
  ]
};

// Print school name
console.log("School:", school.name);

let totalStudents = 0;

// Loop through classes
for (let i = 0; i < school.classes.length; i++) {
  let cls = school.classes[i];

  // Print class name and number of students
  console.log(cls.name + ": " + cls.students + " students");

  // Add to total
  totalStudents += cls.students;
}

// Print total number of students
console.log("Total Students:", totalStudents);
}
printschoolname();