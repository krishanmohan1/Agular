// let head = document.getElementById("head");
// head.style.background="teal"


// let para = document.getElementsByClassName("para");     // it return arrays like oject HTML Collection


// console.log(para)
// console.log(Array.isArray(para))
// let newPara = Array.from(para)
// console.log(Array.isArray(newPara))


// newPara.forEach((ele,index)=>{
//     if(index%2==0){
//         ele.style.background="red"
//         ele.style.color="yellow"
//     }else{
//         ele.style.background="teal";
//         ele.style.color="brown"
//     }
// })


// let heading = document.getElementsByTagName("h1")
// console.log(heading)
// console.log(Array.isArray(heading))
// let arrayHeading = Array.from(heading);
// console.log(Array.isArray(heading))


// arrayHeading.forEach((ele, index)=>{
// if(index%2==0){
//     ele.style.color="brown"
// }else{
//     ele.style.color="crimpson"
// }
// })


// let heading = document.querySelector("#head");
// console.log(heading)
// heading.style.background="teal";


// let para = document.querySelectorAll(".para")   // it return nodeList it has forEach
// console.log(para)
// para.forEach((ele,index)=>{
//         if(index%2==0){
//         ele.style.color="brown"
//         ele.style.backgroundColor="teal"
//     }else{
//         ele.style.color="crimpson"
//     }
// })


// let btnr = document.querySelector("#btnr")
// btnr.addEventListener('click' , ()=>{
//     document.body.style.background="red";
// })


// let btny = document.querySelector("#btny")
// btny.addEventListener('click' , ()=>{
//     document.body.style.background="yellow";
// })


// let btn = document.querySelector("#btn");

// btn.addEventListener("click", () => {
//   document.body.classList.toggle("btnClass");
// });


let input = document.querySelector("input")

input.addEventListener("input" , (ele)=>{
    let inputvalue = ele.target.value;      // learn this to target the input filed and its target 
    console.log(inputvalue)
    if(inputvalue==="red"){
        document.body.style.background="red"
    }else if(inputvalue==="yellow"){
        document.body.style.background="yellow"
    }else if(inputvalue==="orange"){
        document.body.style.background="orange"
    }else if(inputvalue==="orange"){
        document.body.style.background="orange"
    }
})

