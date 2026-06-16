// Normal Copy 

let std1={
    name:"Amit",
    course:"Java"
};
let std2=std1;
std2.name="Vikram";

console.log(std1);
console.log(std2);


let productA={
    item:"laptop",
    price:50000
};
let productB=productA;
productB.price=6000;

console.log(productA);
console.log(productB);

// Shallow Copy 

// method1 Using Spread(...)Operator 
let emp={
    name:"sudheer",
    dept:"IT"
};
let copiedemp={
    ...emp
};
copiedemp.name="Ravi";
console.log(emp);
console.log(copiedemp);

// Method2  Object.assign() 

let car={
    brand:"Tyota",
    model:"Innova"
};

let copiedCar=Object.assign({},car);
copiedCar.model="Fortuner";

console.log(car);
console.log(copiedCar);

// Nested Object 

let Comp={
    name:"ABC Tech",
address:{
    city:"Hyd"
}
};

let copiedComp={
    ...Comp
};

copiedComp.address.city="Bangalore";
console.log(Comp.address.city);

console.log(copiedComp.address.city);

// Deep Copy 

let comp1={
    name:"ABC Tech",
    address:{
        city:"HYD"
    }
};

let copiedcomp1=JSON.parse(JSON.stringify(comp1));
copiedcomp1.address.city="Banglore";

console.log(comp1.address.city);

console.log(copiedcomp1.address.city);





