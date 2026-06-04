function validate (){

    let username=document.getElementById("username").value;
    if (username ===" "){
        document.getElementById ("message").innerHTML="Name is required"
    }
    else{
        document.getElementById("message").innerHTML="Form Submitted"
    }
}

function checkpassword (){
    let password=document.getElementById("password").value;
    if(password.length < 6){
        document.getElementById("result").innerHTML="password must contain at least 6 characters";
    }
    else{
       document. getElementById("result").innerHTML="Valid Password"
    }
}
function validateEmail(){
    let email=document.getElementById("email").value;
    if(email.includes('@')){
        document.getElementById("output").innerHTML="Valid Email"
    }
    else{
        document.getElementById("output".innerHTML="Invalid Email")
    }
}
