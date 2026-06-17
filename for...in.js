// for...in loop 
// without for...in loop example

let Emp={
    Name:"sandeep",
    Dept:"IT",
    Sal:8000
};
console.log(Emp.Name);
console.log(Emp.Dept);
console.log(Emp.Sal);

// By Using For...in Loop 

let Emp1={
    Name:"Videesh",
    Depart:"Testing",
    Sal:7000
};


for(let key in Emp1){
    console.log(key,Emp1[key]);
}

let Std={
    Name:"Amit",
    Course:"Java",
    Marks:80
};
for(key in Std){
    console.log(key,Std[key]);
}

let Laptop={
    Name:"DELL",
    Ram:"16GB",
    Price:55000
};

for(prop in Laptop ){
    console.log(prop,Laptop[prop]);
}

// Date Object 
// To get current Date,time,day,month,year ,minutes 

// Date 

let CurrentDate=new Date();
console.log(CurrentDate);

// Current date 

let today=new Date();
console.log(today.getDate());

// Year 

let year=new Date();
console.log(year.getFullYear());

// Hours 

let hours=new Date();
console.log(hours.getHours());

// Template strings 

// Before ES6 

let nam="Rhul";

console.log("Welcome "+nam);

// After ES6

console.log(`welcome ${nam}`);

let produ="Laptop";
let price=45000;

console.log(`${produ} cost ${price}`);

// Math object 
//  Math.round() 
let no=4.6;
console.log(Math.round(no));

let  no1=4.2;
console.log(Math.round(no1));

// Math.floor()
let a=7.9;
console.log(Math.floor(a));

let b=7.1;
console.log(Math.floor(b));


// Math.ceil()

let  c=8.1;
console.log(Math.ceil(c));

let d=8.9;

console.log(Math.ceil(d));


// Math.max()

let e=20;
let f=40;
let g=89;

console.log(Math.max(e,f,g));
console.log(Math.max(30,45,25,87,99));

// Math.min()
let  h=30;
let i=89;
let j=7;
console.log(Math.min(h,i,j));

console.log(Math.min(99,67,3,13));

//Math.Random()

console.log(Math.random());

let randomNum=Math.floor(Math.random() *10) + 1;
console.log(randomNum);

// String objects 

// To find length
let Nam="Sandeep";
console.log(Nam.length);

// Uppercase
let namee="javascript";
console.log(namee.toUpperCase());

// LOWERCASE 

let namee1="HYPER TEXT";
console.log(namee1.toLocaleLowerCase());

// ChartAt() 
let C="Sandeep";
console.log(C.charAt());

// output S index starts from 0, position 0 contains S letter 

// Includes ()
// Checks weather the string contains that specific word 

let text="javascript";

console.log(text.includes("script"));

// Replace 
// Replaces one text with another 
let text1="Hello Jagan";

console.log(text1.replace("Jagan","sandeep"))

// split ()
// splits a string into Array 

let text2="java,html,css"
console.log(text2.split(","));