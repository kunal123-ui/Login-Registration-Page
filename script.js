const container = document.getElementById("container");

/* PANEL SWITCH */

function showRegister(){
container.classList.add("active");
}

function showLogin(){
container.classList.remove("active");
}


/* REGISTER AUTHENTICATION */

document.getElementById("registerBtn").addEventListener("click",function(){

let username=document.getElementById("regUsername").value.trim();
let email=document.getElementById("regEmail").value.trim();
let password=document.getElementById("regPassword").value.trim();

if(username==="" || email==="" || password===""){
alert("All fields are required!");
return;
}

let user={
username:username,
email:email,
password:password
};

localStorage.setItem("userData",JSON.stringify(user));

alert("Registration Successful!");

/* CLEAR REGISTER FIELDS */
document.getElementById("regUsername").value="";
document.getElementById("regEmail").value="";
document.getElementById("regPassword").value="";

showLogin();

});


/* LOGIN AUTHENTICATION */

document.getElementById("loginBtn").addEventListener("click",function(){

let username=document.getElementById("loginUsername").value.trim();
let password=document.getElementById("loginPassword").value.trim();

if(username==="" || password===""){
alert("Please enter username and password");
return;
}

let storedUser=JSON.parse(localStorage.getItem("userData"));

if(storedUser===null){
alert("No account found. Please register first.");
return;
}

if(username===storedUser.username && password===storedUser.password){

alert("Login Successful!");

/* CLEAR LOGIN FIELDS */
document.getElementById("loginUsername").value="";
document.getElementById("loginPassword").value="";

}
else{
alert("Invalid Username or Password");
}

});


/* SHOW / HIDE LOGIN PASSWORD */

function toggleLoginPassword() {
let pass = document.getElementById("loginPassword");

if(pass.type === "password"){
pass.type = "text";
}
else{
pass.type = "password";
}
}


/* SHOW / HIDE REGISTER PASSWORD */

function toggleRegisterPassword() {
let pass = document.getElementById("regPassword");

if(pass.type === "password"){
pass.type = "text";
}
else{
pass.type = "password";
}
}