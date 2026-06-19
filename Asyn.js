// Synchronous Example 

console.log("Start");
console.log("Learning JavaScript");
console.log("End");

console.log("A");
console.log("B");
console.log("C");


// Output 
// Start
// Learning JavaScript
//   End

// Asynchronous Example 

console.log("A");
setTimeout(function()  {
    console.log("B")
}, 2000);

console.log("C");

// Output 
// A
// C
// B
// JavaScript Does not wait for 2 seconds 

// setTimeout 
console.log("Start");
setTimeout(function() {
    console.log("Learning JavaScript");
    
}, 3000);
console.log("End");

console.log("Welcome To Hyd");

setTimeout(function() {
    console.log("You Order is Confirmed");
    
}, 10000);

// setInterval 

setInterval(function() {
    console.log("Hello")
    
}, 200000);


let count=1;
setInterval(function(){
    console.log(count);
    count++;
},50000)


// ClearTimeout()

let timer=setTimeout(() => {
    console.log("Message Displayed");
}, 3000);

clearTimeout(timer);


function show(){
    console.log("Welcome");
}
let timer1=setTimeout (show,5000);
clearTimeout(timer1);

console.log("Timeout Cancelled ");

// clearInterval

let count1=1;
let timer3=setInterval(()=>{
    console.log(count1);
    count++;
    if(count1 > 5){
        clearInterval(timer3);
    }
},1000);

let timer4=setInterval(() => {
    console.log("Running...");
    
}, 1000);

setTimeout(() => {
    
    clearInterval(timer4);

    console.log("Stopped");

}, 5000);

