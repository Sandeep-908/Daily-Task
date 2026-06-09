// For loop 

for (let j=2;j <= 5; j++){
    console.log(j);
}

for( let i=12; i<= 15;i++) {
    console.log(i)
}

// While loop 

let a =1;
while (a <=5){
    console.log(a);
    a++;
}

// Do-While Loop 
 
let b=1;
do{
    console.log(b);
    b++;

}
while(b<=5);

// For In Example 

let student={
    name:"Sandeep",
    age:23,
    city:"Anantapur"

};
for (let key in student){
    console.log(key,student[key]);
}