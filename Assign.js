// OBJECT CREATION 

 
let students = [
    {
        id: 1,
        name: "Rahul",
        marks: 85
    },
    {
        id: 2,
        name: "Kiran",
        marks: 90
    },
    {
        id: 3,
        name: "Sandeep",
        marks: 95
    }
];
 
console.log("Original Students");
console.log(students);
 
// OBJECT COPYING

 
let copiedStudent = { ...students[0] };
 
console.log("Copied Student");
console.log(copiedStudent);
 

// DATE OBJECT

 
let today = new Date();
 
console.log("Current Date");
console.log(today);
 

// MATH OBJECT
 
let randomNumber =
    Math.floor(Math.random() * 100);
 
console.log("Random Number");
console.log(randomNumber);
 

// STRING OBJECT

 
let course = "javascript";
 
console.log(course.toUpperCase());
 
console.log(course.length);
 
// ADVANCED ARRAY OPERATIONS

 
students.push({
    id: 4,
    name: "Anil",
    marks: 80
});
 
console.log("After Push");
console.log(students);
 

// ARRAY SEARCHING

 
let foundStudent = students.find(
    student => student.name === "Sandeep"
);
 
console.log("Student Found");
console.log(foundStudent);
 
// ARRAY TRANSFORMATION

 
let names = students.map(
    student => student.name.toUpperCase()
);
 
console.log("Uppercase Names");
console.log(names);
 
let toppers = students.filter(
    student => student.marks >= 90
);
 
console.log("Topper Students");
console.log(toppers);
 

// DOM MANIPULATION
 
let container =
    document.getElementById("container");

// DYNAMIC DOM CREATION

 
function displayStudents() {
 
    container.innerHTML = "";
 
    students.forEach(student => {
 
        let div =
            document.createElement("div");
 
        div.innerHTML =
            "<h3>" + student.name + "</h3>" +
            "<p>ID : " + student.id + "</p>" +
            "<p>Marks : " + student.marks + "</p>";
 
        container.appendChild(div);
    });
}
 

// EVENT HANDLING

 
let showBtn =
    document.getElementById("showBtn");
 
showBtn.addEventListener(
    "click",
    displayStudents
);
 

// ADD STUDENT

 
let addBtn =
    document.getElementById("addBtn");
 
addBtn.addEventListener(
    "click",
    function () {
 
        let newStudent = {
            id: students.length + 1,
            name: "Student " + (students.length + 1),
            marks: Math.floor(Math.random() * 100)
        };
 
        students.push(newStudent);
 
        displayStudents();
    }
);
 
// setTimeout()

 
setTimeout(function () {
 
    console.log(
        "Welcome to Student Application"
    );
 
}, 3000);
 

// setInterval()
 
let clock =
    document.getElementById("clock");
 
setInterval(function () {
 
    let currentTime =
        new Date();
 
    clock.innerText =
        currentTime.toLocaleTimeString();
 
}, 1000);