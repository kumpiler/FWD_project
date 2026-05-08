let currentUser =
JSON.parse(localStorage.getItem("currentUser"));

// CHECK IF USER EXISTS

if(!currentUser){

  alert("Please login first");

  window.location.href = "index.html";
}

// GUEST RESTRICTION

if(currentUser.role === "guest"){

  alert("Guests cannot edit profile");

  window.location.href = "dashboard.html";
}

// DISPLAY USER INFO

document.getElementById("name").innerText =
currentUser.name;

document.getElementById("email").innerText =
currentUser.email;

// LOAD PREVIOUS DATA

document.getElementById("bio").value =
currentUser.bio || "";

document.getElementById("skills").value =
currentUser.skills || "";

// SAVE PROFILE FUNCTION

function saveProfile(){

  let bio =
  document.getElementById("bio").value;

  let skills =
  document.getElementById("skills").value;

  // UPDATE CURRENT USER OBJECT

  currentUser.bio = bio;

  currentUser.skills = skills;

  // SAVE CURRENT USER

  localStorage.setItem(
    "currentUser",
    JSON.stringify(currentUser)
  );

  // UPDATE USER INSIDE USERS ARRAY

  let users =
  JSON.parse(localStorage.getItem("users")) || [];

  users = users.map(user => {

    if(user.email === currentUser.email){

      return currentUser;
    }

    return user;
  });

  // SAVE UPDATED USERS ARRAY

  localStorage.setItem(
    "users",
    JSON.stringify(users)
  );

  alert("Profile Updated Successfully!");
}