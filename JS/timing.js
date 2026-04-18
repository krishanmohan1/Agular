console.log("Hiii")

// setTimeout(() => {
//     console.log("Hello Mohan How are you ...");
// }, 3000);


// setTimeout((a,b)=>{
//     document.writeln("My name is "+ a+ " my num is : "+b)
// },10000,a,b);


// let name=prompt("Enter your num : ")
// let num1 = prompt("Enter first : ")


// setTimeout((a,b)=>{
//     document.writeln("My name is "+ a+ " my num is : "+b)
// },5000,name,num1);
// alert("You have registered sucessfully")


console.log("----------------------------------------------------------------------------------------------------")

let tid= setInterval(()=>{
    console.log("Welcome to Asynchronous JS")
},2000);

setTimeout(()=>{
    clearInterval(tid)
    console.log("interval is cleared..")
},4000)