let input = document.querySelector("input");

input.addEventListener("input", (ele)=>{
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


