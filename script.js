let seconds = 40;
let timerInterval;

const timerDisplay = document.querySelector("#timer");
const startButton = document.querySelector("#start");
const stopButton = document.querySelector("#stop");


startButton.addEventListener("click", function() {

    if (timerInterval) {
        return;
    }

    timerInterval = setInterval(function() {

        seconds--;

        timerDisplay.textContent = "00:" + seconds;

        if (seconds <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;

            timerDisplay.textContent = "Time is over";
        }

    }, 1000);

});


stopButton.addEventListener("click", function() {

    clearInterval(timerInterval);
    timerInterval = null;

});