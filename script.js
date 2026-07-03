console.log("===== Student Management Dashboard =====");

// Total Marks
const totalMarks = 500;

// Student Objects

let student1 = {
    name: "Sumit Sharma",
    course: "B.Tech CSE",
    marks: 450,
    age: 21
};

let student2 = {
    name: "Aman",
    course: "Full Stack",
    marks: 390,
    age: 22
};

let student3 = {
    name: "Priya",
    course: "Java",
    marks: 420,
    age: 20
};

let student4 = {
    name: "Rahul",
    course: "Python",
    marks: 180,
    age: 21
};

let student5 = {
    name: "Neha",
    course: "React",
    marks: 400,
    age: 22
};

// Array

let students = [
    student1,
    student2,
    student3,
    student4,
    student5
];

console.log("===== Student Details =====");

for (let i = 0; i < students.length; i++) {

    let student = students[i];

    // Percentage
    let percentage = (student.marks / totalMarks) * 100;

    // Result
    let result;

    if (percentage >= 40) {
        result = "Pass";
    } else {
        result = "Fail";
    }

    // Bonus Grade

    let grade;

    if (percentage >= 80) {
        grade = "A";
    } else if (percentage >= 60) {
        grade = "B";
    } else if (percentage >= 40) {
        grade = "C";
    } else {
        grade = "F";
    }

    console.log("-----------------------------");
    console.log("Student Name :", student.name);
    console.log("Course       :", student.course);
    console.log("Age          :", student.age);
    console.log("Total Marks  :", student.marks);
    console.log("Percentage   :", percentage + "%");
    console.log("Result       :", result);
    console.log("Grade        :", grade);

}

console.log("-----------------------------");

// Dashboard Statistics

let totalStudents = students.length;
let totalCourses = 4;

let totalPercentage = 0;
let passCount = 0;

for (let i = 0; i < students.length; i++) {

    let percentage = (students[i].marks / totalMarks) * 100;

    totalPercentage += percentage;

    if (percentage >= 40) {
        passCount++;
    }

}

let averagePercentage = totalPercentage / totalStudents;

let passPercentage = (passCount / totalStudents) * 100;

console.log("===== Dashboard Statistics =====");

console.log("Total Students :", totalStudents);
console.log("Total Courses :", totalCourses);
console.log("Average Percentage :", averagePercentage.toFixed(2) + "%");
console.log("Pass Percentage :", passPercentage + "%");