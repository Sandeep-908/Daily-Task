// Event Bubbling()

let box =document.getElementById("box");

let button=document.getElementById("btn");

button.addEventListener("click",
    function(){
        console.log("Button Clicked");
    });

    box.addEventListener(
        "click",
        function(){
            console.log("Div Clicked");
        });

        let parent=document.getElementById("parent");

        let child=document.getElementById("child");
        
        parent.addEventListener("click", ()=>{
            console.log("Parent Clicked");
        });

        child.addEventListener("click",()=>{
            console.log("Button  Clicked");
        });

        // Event Capturing 

        let pare=document.getElementById("parent1");

        let chilld=document.getElementById*("child1");

        parent1.addEventListener("click", ()=>{
            console.log("Parent");
        },true
    );
    child1.addEventListener("click", ()=> {
        console.log("Button");
    } ,true

    );

    grandparent.addEventListener(
        "click", ()=>{
            console.log("Grandparent");
        },true
    );

    parent.addEventListener(
        "click",()=>{
            console.log("parent");

        },true
    );

    child.addEventListener(
        "click",()=>{
            console.log("Child")
        },true 
    );
    

    // Event Deligation 
let fruits =document.getElementById("fruits");

fruits.addEventListener(
    "click",
    function(event){
        console.log(event.target.textContent );
    }
);

document.getElementById("menu").addEventListener(
    "click", function(event){
        console.log(event.target.textContent);
    }
);

// Normal Events 
// Click Event 

let button3=document.getElementById("butn");

button3.addEventListener(
    "click",
    function(){
        console.log("Button Clicked")
    }
);

// Input Event 

let user=document.getElementById("username");
user.addEventListener(
    "input",
    function(){
        console.log(user.value);
    }
);

// Throttling 

let canClick=true;
document.getElementById("btn1").addEventListener(
    "click",
    function(){
        if (canClick){
            console.log("Clicked");
            canClick=false;
            setTimeout(function(){
canClick=true;
            },2000);
        }
    }
);


let allow=true;
window.addEventListener(
    "scroll",
    function(){
        if (allow){
            console.log("Scrolling");
            allow=false;
            setTimeout(function()  {
                allow=true;
            }, 1000);
        }
    }
);

// Debouncing 
 let timer;
 document.getElementById("search")
 .addEventListener(
    "input",
    function(){
        clearTimeout(timer);
        timer=setTimeout(function() {
            console.log("Searching...");
        }, 1000);
    }
 );


let timer1;
window.addEventListener(
    "resize",
    function(){
        clearTimeout(timer1);
        timer1=setTimeout(function() {
            console.log("Resized");
        }, 500);
    }
);

// Callback Functions

function greet(name){
    console.log("Hello "+name);

}
function processUser(Callback){
    Callback("Sandeep");
}

processUser(greet);

// Promises 

let promise=new Promise(
    function(resolve,reject){
        resolve("Data Loaded");
    }
);
console.log(promise);


let promise1=new Promise(
    function(resolve,reject){
        reject("Server Error");
    }
);
// console.log(promise1); 

// .Then() 
let promise2=new Promise(
function(resolve,reject){
resolve("Payment Success");
}
);

promise2.then(function(result){
    console.log(result);
}
);


// .Caugh ()
let promise3=new Promise(
    function(resolve,reject){
        reject("Payment Failed");
    }
);
promise3.catch(function(error){
 console.log(error);
}
);







