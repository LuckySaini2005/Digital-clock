let hours = document.querySelector("#hours");
let minutes = document.querySelector("#minutes");
let seconds = document.querySelector("#seconds");
let ampm = document.querySelector("#ampm");
let dateBox = document.querySelector("#date");
let greeting = document.querySelector("#greeting");
let progress = document.querySelector("#progress");

function updateClock(){

    let now = new Date();

    let hr = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();

    let period = hr >= 12 ? "PM" : "AM";

    if(hr > 12){
        hr -= 12;
    }

    if(hr === 0){
        hr = 12;
    }

    hours.innerText = String(hr).padStart(2,"0");
    minutes.innerText = String(min).padStart(2,"0");
    seconds.innerText = String(sec).padStart(2,"0");

    ampm.innerText = period;

    dateBox.innerText =
        now.toLocaleDateString(
            "en-US",
            {
                weekday:"long",
                year:"numeric",
                month:"long",
                day:"numeric"
            }
        );

    let currentHour = now.getHours();

    if(currentHour < 12){
        greeting.innerText = "☀️ Good Morning";
    }
    else if(currentHour < 17){
        greeting.innerText = "🌤️ Good Afternoon";
    }
    else if(currentHour < 20){
        greeting.innerText = "🌇 Good Evening";
    }
    else{
        greeting.innerText = "🌙 Good Night";
    }

    let totalSeconds =
        currentHour * 3600 +
        min * 60 +
        sec;

    let percent =
        (totalSeconds / 86400) * 100;

    progress.style.width =
        percent + "%";
}

updateClock();

setInterval(updateClock,1000);