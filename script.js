let seconds = 30;

let timer = setInterval(function() {
    console.log(seconds);
    seconds--;
    if ( seconds < 0 ) {
        clearInterval(timer)
        console.log("!is over")
    }
}, 1000);