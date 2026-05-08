let currentUser=
JSON.parse(localStorage.getItem("currentUser"));

let demoPosts=[
{
title:"AI Research Team",
description:"Looking for AI enthusiasts for competition projects.",
skills:"Python, ML",
applicants:[]
},
{
title:"Frontend Web Project",
description:"Need frontend developers for community platform.",
skills:"HTML, CSS, JS",
applicants:[]
},
{
title:"Hackathon Team",
description:"Searching for creative teammates.",
skills:"DSA, UI/UX",
applicants:[]
}
];

let savedPosts=
JSON.parse(localStorage.getItem("posts"));

let posts=savedPosts && savedPosts.length>0
? savedPosts
: demoPosts;

welcomeText.innerText=
`Welcome, ${currentUser.name} 🌸`;

totalPosts.innerText=posts.length;

let container=
document.getElementById("postsContainer");

function showPosts(){

container.innerHTML="";

posts.forEach((post,index)=>{

container.innerHTML+=`

<div class="post">

<div class="post-top">

<img
src="https://i.pravatar.cc/150?img=${index+10}"
class="profile-pic"
>

<div>
<h3>${post.title}</h3>
<p>Posted by SAU Student</p>
</div>

</div>

<p>${post.description}</p>

<p><b>Skills:</b> ${post.skills}</p>

<button onclick="apply(${index})">
Apply Now
</button>

</div>

`;
});
}

function apply(index){

if(currentUser.role==="guest"){
alert("Guests cannot apply");
return;
}

posts[index].applicants.push(currentUser.name);

localStorage.setItem(
"posts",
JSON.stringify(posts)
);

alert("Applied Successfully!");
}

showPosts();