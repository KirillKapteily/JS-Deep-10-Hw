//1
let timesThatMessageAppered = 0;
let runningInterval = setInterval(() => {
    timesThatMessageAppered++;
    let p = document.createElement("p");
    p.textContent = `Message ${timesThatMessageAppered}`;
    document.body.appendChild(p);

    if (timesThatMessageAppered > 4) {
        clearInterval(runningInterval);
    }
}, 1000);

//2
let colorBox = document.querySelector(".colorBox");

setInterval(() => {
    function getRandomHex() {
        return `#${getRandomColor()}`;
    }
    function getRandomColor() {
        let r = Math.floor(Math.random() * 256).toString(16)
        let g = Math.floor(Math.random() * 256).toString(16)
        let b = Math.floor(Math.random() * 256).toString(16)
        return `${r}${g}${b}`
    }
    let roundedCornors = [10, 30, 50, 70];
    let randomNumber = Math.floor(Math.random() * roundedCornors.length);
    colorBox.style.backgroundColor = getRandomHex();
    colorBox.style.borderRadius = roundedCornors[randomNumber] + "px";
}, 1000);

//3
let time = 30;
let points = 0;
let clicks = 0;
let gameElem = document.querySelector(".gameElem");
let timeDisplay = document.querySelector(".timeDisplay");
let pointDiplay = document.querySelector(".pointDiplay");
let clickDisplay = document.querySelector(".clickDisplay");
let runningInterval2 = setInterval(() => {
    let randomPositions = [100, 200, 300, 400, 500];
    let randomNumber = Math.floor(Math.random() * randomPositions.length);

    gameElem.style.top = randomPositions[randomNumber] + "px";
    gameElem.style.left = randomPositions[randomNumber] + "px";

    time--;
    console.log(time);

    timeDisplay.textContent = time;

    if (time == 0) {
        clearInterval(runningInterval2);
        alert("Time's up!")
    }
}, 1000);


let clickDetected = () => {
    clicks++;
    clickDisplay.textContent = `Clicks: ${clicks}`;
}

let clickDetectedOnBox = () => {
    points++
    pointDiplay.textContent = `Clicks on the box: ${points}`;
}

gameElem.addEventListener("click", clickDetectedOnBox);
document.addEventListener("click", clickDetected);

//4
let delayedMessageInp = document.querySelector(".delayedMessage");
let setDelayBtn = document.querySelector(".setDelayBtn");
let delayedMessageDisplay = document.querySelector(".delayedMessageDisplay")
let timeDisplay2 = document.querySelector(".timeDisplay2");


let msg = "Delayed message";

let startTimer = () => {
    let delayedTime = delayedMessageInp.value;
    let turnToMlsecs = delayedTime * 1000;
    let time2 = delayedTime;

if (delayedTime < 1) {
    alert("Enter grater number")
} else {
     let rnt = setInterval(() => {
        time2--;
        timeDisplay2.textContent = `Time to deliver Message: ${time2}`;
            if (time2 == 0) {
        clearInterval(rnt);
    }
    }, 1000)

    setTimeout(() => {
        delayedMessageDisplay.textContent = msg;
    }, turnToMlsecs);
}

   
}
setDelayBtn.addEventListener("click", startTimer);