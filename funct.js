// Functions 
function greet(){
    console.log("Hello Sandeep");

}
greet();

function add(){
    console.log(10+20);
}
add();

// Function Expression 
// functions 2 types 
// 1.Named Function Expression
// 2.Anonymous Function 

let fun=function (){
    console.log("Welcome To Java Course");

}
fun();

// Named Function Expression 

let fun1=function Welcome(){
    console.log("Hello User")
}
fun1();


let fun2=function add(){
    console.log(20+30)
}
fun2();

// Anonymous Function Expression 

let exp=function(){
    console.log("Hello User");
}
exp();


let city=function(){
    console.log("Hyderabad");
}
city();

// Arrow Functions 

// normal function vs arrow function 
// normal function 

function sayhi(){
    console.log("Hiii")
}
sayhi();

// Arrow function 
const sayHi=()=>{
    console.log("Hii Hope you are doing good")
};
sayHi();

// with one parameter 

const greet1=(name)=>{
    console.log("Good Morning " + name)
};
greet1("Sandeep");

// Multiple Parameters 

const add1=(a,b)=>{
    console.log(a+b)
};
add1(90,129);


// Recursive function 

function factorial(v){
    if (v===1){
        return 1;
    }
    return v* factorial(v-1);
}

console.log(factorial(5));

// Fibonacci series 

function fibonacci(n){
    if(n<=1){
        return n;
    }
    return fibonacci(n-1) +fibonacci(n-2);
}
console.log(fibonacci(6))


// Diff between var let const 

var name="sandeep";
name="Reddy";
console.log(name);

// Output "Reddy" =  Here Redeclaration Allowed 

let age =23;
 age= 24;
 console.log(age)


const country ="India "
// country= "USA"      here Reassigned not allowed
console.log(country)


// Scope using var,let ,const 

if (true){
    var a=10;

}
console.log(a);

// var and let  is accesible outside block 

if (true){
    const c=40;

}
// console.log(c) 

// Error C exists only inside the block 

// Hoisting 

gree ();
function gree(){
    console.log ("hello")
}

// var Hoisting 































