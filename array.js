// Arrays 

let products=["Laptop","Mobile","Tablet"];
console.log(products);

let employees=["Sandeep","Likith","pavan"];
console.log(employees);

// Accessing Elements from products (Index )


let product=["Samsung","Vivo","Oppo"];

console.log(product[1]);

let emp=["Rosy","Aarav","Arjun"];

console.log(emp[2]);

// Adding Elements To Array 

let course=["Java","HTML","CSS"];
course.push("JavaScript");

console.log(course);

let city=["HYD","ATP","BNGLR"];

city.push("Kochi","Munnar","Allepy");

console.log(city)

// Adding Elements At Begining 
let numb=[102,103,104];

numb.unshift(101);
console.log(numb)

let months=["February","March","April"];

months.unshift("January");

console.log(months)

// Add Elements at any Position 


let department=["hr","Finance","Support"];
department.splice(1,0,"IT");
console.log(department);

let cities=["hyd","Mum","chennai"];

cities.splice(0,0,"Munnar");

console.log(cities);

// Removing Elements 

// 1.Remove Last Element 

let tech=["html","css","git"];
tech.pop();
console.log(tech);

let subj=["Maths ","Science","Social","English"];

subj.pop();
console.log(subj);

// 2.Remove First Element 

let movie=["kgf","RRR","KGF2"]
movie.shift();

console.log(movie);

let game=["Footbal","Cricket","Volleyball"];

game.shift();

console.log(game)

// 3.Remove Elements at any position 

let route=["route1","route2","route3"];

route.splice(2,1);

console.log(route)

// Multidimensional arrays 

let classroom=[
["rahul",78],
["ravi",98],
["sangeeta",36]

];
console.log(classroom);

let movie1=[
    ["KGF", "morning"],
    ["Jailer","Afternoon"],
    ["RRR","Evening"]
];
console.log(movie1);


// Array Length 

let clas=["Sandeep","Aarav","Khaleel","Dinesh"];
console.log(clas);
console.log(clas.length);

let sub=["HTML","CSS","JS","GIT","REACTJS"];

console.log(sub.length)

// Inclides () = Checks Wheather Element exist or not in array 

let inventory=["Mobile","TV","laptop"];
console.log(inventory.includes("TV"));
console.log(inventory.includes("Charger"))

// Indexof =Finds elements position 

let nam=["sandeep","Balaji","Madhavi","Meena"]
console.log(nam.indexOf("Meena"));

console.log (nam.indexOf("Madhavi"))

console.log(nam.indexOf("vamsi"))

// Lastindexof 

let num1=[10,40,60,40,70];
console.log(num1.lastIndexOf(40));

let scores=[220,320,530,220,];

console.log(scores.lastIndexOf(220));

// Making An Array Empty 

// method1 
let cart=["Shoe","Bag","Watch"];
cart=[];
console.log(cart)

// Method2 

let cart1=["Shoe","Bag","Watch"];
cart1.length=2;
console.log(cart);


// Combining Arrays 

    //    Method 1 Using Concat()

    let frontend=["javascript","html","css"];
    let backend=["java","mysql","maven"];

    let techno=frontend.concat(backend);
    console.log(techno);


let fruits=["Mango","Apple","Banana"];
let veg=["Tomato","chillli","brinjal","Potato"];

let v=fruits.concat(veg);
console.log(v);

// Method 2 Using Spread operator (...) 

let sub2=["Maths","Social","science"];
let sub3=["Telugu","English","hindi"];

let subjec=[...sub2,...sub3];
console.log(subjec);


let fruits1=["Mango","Apple","Banana"];
let veg1=["Tomato","chillli","brinjal","Potato"];

let x=[...fruits1,...veg1];
console.log(x);

// Looping through Arrays 
// Using for loop 

let produ=["Apple","banana","Mango","lemon"];

for(i=0;i<produ.length;i++);{
    console.log(produ)
}


let fruit2=["Apple","banana","Mango","lemon","Tomato","chillli","brinjal","Potato"]
for (i=0;i<fruit2.length;i++){
    console.log(fruit2[i]);
}


// Using for..of =used to directly get array value, no need index



