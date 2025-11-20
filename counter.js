let counter = document.getElementById("counter")
let dec_btn = document.getElementById("dec_btn")
let reset_btn = document.getElementById("reset_btn")
let inc_btn = document.getElementById("inc_btn")

let count = 0;
function updateCounter() {
    counter.textContent = count;

    if (count > 0) {
        counter.style.color = "green";

    }
    else if (count < 0) {
        counter.style.color = "red";
    }
    else {
        counter.style.color = "black";
    }
}

function decrease() {
    count--;
    updateCounter();
}
function reset_counter() {
    count = 0;
    updateCounter();
}

function increment() {
    count++;
    updateCounter();
}

dec_btn.addEventListener("click", decrease);
reset_btn.addEventListener("click", reset_counter);
inc_btn.addEventListener("click", increment);

