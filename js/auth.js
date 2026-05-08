function toggleForm(){

loginForm.classList.toggle("hidden");
signupForm.classList.toggle("hidden");

formTitle.innerText=
formTitle.innerText==="Login"
? "Sign Up"
: "Login";
}

function signup(){

let name=signupName.value;
let email=signupEmail.value;
let password=signupPassword.value;

if(!name || !email || !password){

signupError.innerText="Fill all fields";
return;
}

let users=
JSON.parse(localStorage.getItem("users")) || [];

let exists=
users.find(user=>user.email===email);

if(exists){

signupError.innerText="User already exists";
return;
}

let user={
name,
email,
password,
role:"student"
};

users.push(user);

localStorage.setItem(
"users",
JSON.stringify(users)
);

alert("Signup Successful!");

toggleForm();
}

function login(){

let email=loginEmail.value;
let password=loginPassword.value;

let users=
JSON.parse(localStorage.getItem("users")) || [];

let validUser=
users.find(user=>
user.email===email &&
user.password===password
);

if(!validUser){

loginError.innerText="Invalid credentials";
return;
}

localStorage.setItem(
"currentUser",
JSON.stringify(validUser)
);

window.location.href="dashboard.html";
}

function guestLogin(){

let guest={
name:"Guest User",
email:"guest@sau.com",
role:"guest"
};

localStorage.setItem(
"currentUser",
JSON.stringify(guest)
);

window.location.href="dashboard.html";
}

function forgotPassword(){

let email=prompt("Enter registered email");

let users=
JSON.parse(localStorage.getItem("users")) || [];

let user=
users.find(user=>user.email===email);

if(!user){
alert("No account found");
}else{
alert("Password: "+user.password);
}
}