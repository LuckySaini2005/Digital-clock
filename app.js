console.log("JavaScript Loaded");
let clock = document.querySelector(".clock");
let date = document.querySelector(".date");

function updateClock(){

    let now = new Date();

    let hrs = String(now.getHours()).padStart(2,"0");
    let mins = String(now.getMinutes()).padStart(2,"0");
    let secs = String(now.getSeconds()).padStart(2,"0");

    clock.innerText = `${hrs}:${mins}:${secs}`;

    let options = {
        weekday:"long",
        year:"numeric",
        month:"long",
        day:"numeric"
    };

    date.innerText =
        now.toLocaleDateString("en-US",options);
}

updateClock();

setInterval(updateClock,1000);