let inc = document.getElementById("inc")
let dec = document.getElementById("dec")
let reset = document.getElementById("reset")
let count = document.getElementById("count")

let initial = 0

function updateCount(){
    count.innerHTML = initial;

    if (initial > 0) {
        positive.innerHTML = initial;
        negative.innerHTML = 0;
        zero.innerHTML = 0;
    }

    else if (initial < 0) {
        positive.innerHTML = 0;
        negative.innerHTML = initial;
        zero.innerHTML = 0;
    }

    else {
        positive.innerHTML = 0;
        negative.innerHTML = 0;
        zero.innerHTML = 0;
    }
}

inc.addEventListener("click",()=>{
    count.innerHTML = ++initial;
    updateCount();
})

dec.addEventListener("click",()=>{
    count.innerHTML = --initial;
    updateCount();
})

reset.addEventListener("click",()=>{
    count.innerHTML = 0;
    initial=0;
    updateCount();
})