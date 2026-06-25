// Output Methods 
// 1.console.log()

let cricketScore=185;
console.log(cricketScore);

// 2.Inner HTML 
 let trainNum=12701;

 document.getElementById("result")
 .innerHTML= trainNum;

//  document.write()
 
document.write("Hello JavaScript");

document.write("<br>");

document.write("welcome Sandeep");

alert("Login Successful");

// BOM (Browser Object Model )

// 1.Navigator 

let btn=document.getElementById("btn");

btn.addEventListener(
    "click",
    function(){
        console.log("Browser :" ,navigator.userAgent);
        console.log("Language: " ,navigator.language);
    }
);
// Displays Browser and Language info

console.log("Online Status :",navigator.onLine);
console.log("Platform :" ,navigator.platform);
// Checks Internet connection status and Operating system 

// 2.Location Object 


let urlBtn=document.getElementById("urlBtn");
urlBtn.addEventListener(
    "click",
    function(){
        console.log("Current URL :", location.herf );

        console.log("Host :",location.host);
    }
);
// displays current page URL and Host name 

 let reloadBtn=document.getElementById("reloadBtn");
 reloadBtn.addEventListener(
    "click",
    function(){
        location.reload();
    }
 );
// Reloads Current Page 

//   3.History 

let backBtn=document.getElementById("backBtn");

backBtn.addEventListener(
    "click",
    function(){
        history.back(); 
    }
);
// Moves to previous page 


let forwardBtn=document.getElementById("forwardBtn");

forwardBtn.addEventListener(
    "click",
    function(){
        history.forward();
    }
);
// history.forward() = moves to next page 

//4. Screen Info 

let ScreenBtn=document.getElementById("screenBtn");
ScreenBtn.addEventListener(
    "click",
    function(){
        console.log("Width: ",screen.width);
        console.log("Heigth :",screen.height);
    }
);

// displays Screen Width And Height 


// API Calls 

// Get API 

let buton=document.getElementById("buton");

buton.addEventListener(
    "click",
    function(){
        fetch("https://jsonplaceholder.typicode.com/posts")
        .then(response => response.json())
        .then(data => {
            console.log(data);
        });
    }
);


fetch("https://jsonplaceholder.typicode.com/users/1")
.then(response => response.json())
.then(user =>{
    console.log(
        "Name: ",
        user.name
    );
    console.log(
        "Email: ",
        user.email
    );
}); // gets one user's details from the server

// Post API 
// it is used to send data to the server 

fetch("https://jsonplaceholder.typicode.com/posts", 
{
    method : "POST",
    headers:{
        "Content-Type":
        "application/json"
    },
    body:JSON.stringify({
        name:"Aarav Reddy",
        email:"aaru@gmail.com"
    })
}

)
.then(response => response.json())
.then(data =>{
    console.log(data);
});

// API Error Handling 

async function getData1() {
    try{
        let response=
        await fetch("https ://wrong-url.com");
        let data=await response.json();
        console.log(data);
    }
catch(error){
console.log("API Error");
}
    
}
getData1()
// if API fails , catch block handles the error 

// API Success And Failure 


fetch(
    "https://jsonplaceholder.typicode.com/users"
)
.then(response => {
 
    if(response.ok) {
 
        console.log(
            "API Success"
        );
 
        return response.json();
    }
 
    throw new Error(
        "API Failed"
    );
 
})
.then(data => {
 
    console.log(data);
 
})
.catch(error => {
 
    console.log(error.message);
 
});




