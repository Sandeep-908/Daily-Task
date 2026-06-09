// Functions  without Parameters
function greet(){
    console.log("Welcome");
}
greet();
greet();


// Functios With Parameters 

function great(name){
    console.log("welcome "+name);

}
great("sandeep")


function num(number){
    console.log("Number is "+number)
}
num(45)


// Arguments 
function dc(name1){
    console.log(name1);
}
dc("Deepu")



function add(a,b){
    console.log(a+b);
}
add(45,35)


function mul(c,d){
    console.log(c*d);
}

mul(2,5)


function std(name,course){
    console.log(name+course)
}

std("Sandeep ","Web Development")

// Default Parameters 

function fun(name="Sandeep"){
    console.log("Hii "  +name);
}
fun();

function add1(a=10,b=30){

    console.log(a+b);

}
add1()











