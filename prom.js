// Promise all() 

let promise1=Promise.resolve("HTML");
let promise2=Promise.resolve("CSS");
let promise3=Promise.resolve("Java Script");

Promise.all([
    promise1,
    promise2,
    promise3
])
.then(function(result){
    console.log(result);
});

let p1=new Promise(function(resolve){
    setTimeout(function() {
        resolve("Data 1")
    }, 2000);
});

let p2=new Promise(function(resolve){
    setTimeout(function() {
        resolve("Data 2")
    }, 3000);
});

Promise.all([p1,p2])
.then(function(result){
    console.log(result);

})

// Promise.race()

let p3=new Promise(resolve =>
setTimeout(() => resolve("First"),
     1000)

);

let p4=new Promise(resolve =>
setTimeout(() => resolve("Second"),
    
 2000)
);

Promise.race([p1,p2])
.then(result =>console.log(result));

// Program2

let p5=new Promise((resolve,reject) =>
setTimeout(() => reject("Failed"),
     1000)

);

let p6=new Promise(resolve =>
setTimeout(() => resolve("Success"),
    
 2000)
);

Promise.race([p5,p6])
.catch(error => console.log(error));

// Promise.allsettled() 

let p7=Promise.resolve("HTML");
let p8=Promise.reject("Error");

Promise.allSettled([p7,p8])
.then(result => console.log(result));

// Program2 

Promise.allSettled([
    Promise.resolve("A"),
    Promise.resolve("B")
])
.then(result => console.log(result));


// promise.any() 

let s1=Promise.reject("Error");
let s2=Promise.resolve("Success");

Promise.any([s1,s2])
.then(result => console.log(result));

Promise.any([
    Promise.reject("A"),
    Promise.reject("B")
])

.catch(error => console.log(error));

// Async & Await 

function getData(){
    return new Promise ((resolve) => {
        setTimeout(() => {
            resolve("Data Loaded");

        }, 2000);
    });
}

async function displayData() {
    let result=await getData();
    console.log(result);
    
}
displayData();

function getUser(){
    return new Promise((resolve)=>{
        setTimeout(() => {
            resolve("Sandeep");
        }, 1000);
    });
}
async function showUser() {
    let user=await getUser();
    console.log("User Name : ", user);
    console.log("Login Successful");
    
}

showUser();

// Async Function 

async function great(){
    return "Hello Java Script";

}
great()
.then((result) =>{
    console.log(result);
});


async function getStudent(){
    let student= {
        id: 1,
        name:"Rahul",
        course:"JavaScript"
    };
    return student;
}
getStudent()
.then((result) =>{
console.log(result);
});

// Error Handling Using try..catch 

 function getDat(){
    return new Promise((resolve,reject)=>{
        reject("Server Error");

    });

 }
 async function loadDat () {
    try{
        let result=await getDat();
        console.log(result);
    } catch(error){
        console.log("Error : " , error);
    }
 }
 loadDat();

//  Object Destructuring 

let std={
    id:101,
    name:"Sandeep",
    course:"Java"
};
let {id,name,course}=std;
console.log(id);
console.log(name);
console.log(course);

let emp={
    Eid:34,
    Ename:"vinod",
    sal:8900
    
};
    
    let{Ename,sal}=emp;
    console.log(Ename);
    console.log(sal);

    // Array Destructuring 
    
let colors=[
    "Red",
    "Green",
    "Blue"
];
let[first,second,third]=colors;
console.log(first);
console.log(second);
console.log(third);


let num=[10,20,30,40];

let [a,b]=num;
console.log(a);
console.log(b);

// iterators 

let numbers=[89,78,45,63,44];
let iterator=numbers[Symbol.iterator]();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());

// Generators

function* numb(){
    yield 1;
    yield 2;
    yield 3;

}

let result=numb();

console.log(result.next());
console.log(result.next());
console.log(result.next());

 function* stud(){
 yield "Sandeep";
    yield "Rahul";
    yield "Balu";
}
let data=stud();
console.log(data.next());
console.log(data.next());
console.log(data.next());