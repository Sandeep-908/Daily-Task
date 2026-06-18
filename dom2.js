// DOM Traversing 

// Parent element 

let para=document.querySelector("h4");
console.log(para.parentElement);

let para2=document.querySelector("h5");
// console.log(para2.parentElement); 

//Child element 

let box=document.getElementById("box");
console.log(box.children);

// Sibiling Element 

let first=document.getElementById("first");
console.log(first.nextElementSibling);

let second =document.getElementById("second");
console.log(second.previousElementSibling);

// Creating DOM Elements 

let heading=document.createElement("h1");
heading.textContent=("Welcome User");

console.log(heading);

let button=document.createElement("button");
button.textContent="submit";
console.log(button);

// Adding Elements to DOM 

let head=document.createElement("h3");
head.textContent="JavaScript DOM";
document.getElementById("cont").appendChild(head);

console.log(head);


let paragra=document.createElement("p");

paragra.textContent="Learning DOM";
document.body.appendChild(paragra);
console.log(paragra);

// Add addEventListener 

let button1=document.getElementById("btn");

button1.addEventListener(
    "click",
    function(){
        alert("Button Clicked");
    });

     console.log(button);