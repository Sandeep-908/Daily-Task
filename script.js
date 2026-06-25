// Modules Import & Export 

import {add ,multiply ,city,company, calDiscount} from "./math.js";
console.log(add(34,66));
console.log(multiply(5,4));

console.log(company);
console.log(city);


// Web Storage 
// 1.Local Storage 
// 2.Session Storage 

//1. localStorage 
//  save data 
document.getElementById("saveBtn")
.addEventListener(
    "click",
    function(){
        localStorage.setItem(
            "name",
            "sandeep"
        );
    }
);

// retrive data 

let users=localStorage.getItem(
    "name"
);
console.log(users);


// sessionStorage 

// Store Data 
  
document.getElementById("loginBtn")
.addEventListener(
    "click",
    function(){
        sessionStorage.setItem(
            "user",
            "Rahul"
        );
    }
);

// Retrive Data 

let user1 =sessionStorage.getItem(
    "user"
);
console.log(user1);

// Error Handling 
// try-catch 
 
try{
    console.log(student);

}
catch(error){
    console.log(
        "variable Not Found "
    );
}

// try-catch-finally 

try{
    let result=10/7;
    console.log(result);
}
catch(error){
    console.log(error);
}

finally{
    console.log(
        "Execution completed"
    );
}

// throw 

let age=15;
try{
    if(age<18){
        throw "Not Eligible";
    }
}
catch(error){
    console.log(error);
}

// Modules 

 let finalprice=calDiscount(2500);
 console.log(finalprice);

//  2.Store data  

document.getElementById("saveMovie")
.addEventListener("click",() =>{
    let movieName=document.getElementById("movieInput")
    .Value;

    localStorage.setItem(
        "FavoriteMovie",
        movieName
    );
});
// retrive local storage data 

let selectedMovie=localStorage.getItem(
    "FavoriteMovie"
);
console.log(selectedMovie);

// sessionStorage 

document.getElementById("joinClass").addEventListener("click",()=>{
    sessionStorage.setItem(
        "currentBatch",
        "Javascript Morning Batch"
    );
});














