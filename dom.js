// DOM 

//console.log(document.body); 
console.log(document.title);

let text=document.getElementById("msg").textContent;

console.log(text);

// 1.Inner HTML 
// innerHTML reads everything inside the div including html tags
// returns  output with tags

let tex=document.getElementById("box").innerHTML;
console.log(tex);

// 2.Text Content 
// returns only Text , no Html tags 

let tex1=document.getElementById("msg").textContent;
console.log(tex1);

// 3.innerHTML
// Reads only visible text ,similar to textContent

let value=document.getElementById("demo").innerHTML;
console.log(value);

// 3.Selecting DOM Objects 
// 1.getElementById 

let heading=document.getElementById("msg");
console.log(heading);

// 2.queryselector() 
// returns first matching elements 

let sandeep=document.querySelector(".a");
console.log(sandeep.textContent);

// 3.querySelectorAll()
// returns all matching elements 

let items=document.querySelectorAll("p");
console.log(items);


let vinay=document.querySelectorAll("li");
console.log(vinay.length);

