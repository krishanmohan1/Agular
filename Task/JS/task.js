let inc = document.querySelector("#inc");
let dec = document.querySelector("#dec");
let res = document.querySelector("#res");
let counter = document.querySelector(".counter");

let count = 0;

function updateDisPlay(){
    counter.textContent=count;
}

inc.addEventListener("click",()=>{
    count++;
    updateDisPlay();
})

dec.addEventListener("click",()=>{
    count--;
    updateDisPlay();
})

res.addEventListener("click",()=>{
    count=0;
    updateDisPlay();
})