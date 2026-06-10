let currentCourse = "";

let progress =
localStorage.getItem("progress")
|| 0;

document.getElementById(
"progressBar"
).style.width =
progress + "%";

function loadCourse(title,video){

currentCourse = title;

document.getElementById(
"courseTitle"
).innerText = title;

document.getElementById(
"videoPlayer"
).src = video;

}

function completeCourse(){

progress += 33;

if(progress > 100){
progress = 100;
}

document.getElementById(
"progressBar"
).style.width =
progress + "%";

localStorage.setItem(
"progress",
progress
);

if(progress >= 100){

document.getElementById(
"certificateText"
).innerHTML =

`🎉 Congratulations!
You have successfully completed
the course and earned a certificate
for <b>${currentCourse}</b>.`;

}

}