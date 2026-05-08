// GET CURRENT USER

let currentUser =
JSON.parse(localStorage.getItem("currentUser"));

// CHECK LOGIN

if(!currentUser){

  alert("Please login first");

  window.location.href = "index.html";
}

// GUEST RESTRICTION

if(currentUser.role === "guest"){

  alert("Guests cannot create posts");

  window.location.href = "dashboard.html";
}

// CREATE POST FUNCTION

function createPost(){

  // GET VALUES

  let title =
  document.getElementById("title").value;

  let description =
  document.getElementById("description").value;

  let skills =
  document.getElementById("skills").value;

  let teamSize =
  document.getElementById("teamSize").value;

  // VALIDATION

  if(
    !title ||
    !description ||
    !skills ||
    !teamSize
  ){

    alert("Please fill all fields");

    return;
  }

  // GET POSTS

  let posts =
  JSON.parse(localStorage.getItem("posts"))
  || [];

  // NEW POST OBJECT

  let newPost = {

    title:title,

    description:description,

    skills:skills,

    teamSize:teamSize,

    postedBy:currentUser.name,

    applicants:[]
  };

  // PUSH POST

  posts.push(newPost);

  // SAVE POSTS

  localStorage.setItem(
    "posts",
    JSON.stringify(posts)
  );

  // SUCCESS

  alert("Opportunity Posted Successfully!");

  // REDIRECT

  window.location.href =
  "dashboard.html";
}