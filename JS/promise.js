let promise = new Promise((res,rej)=>{
    let isMarried = false;
    if(isMarried){
        res("Married")
    }else{
        rej("Not Married")
    }
})


promise.then((data)=>{
    console.log("Status is "+ data)
}).catch((data)=>{
    console.log("Status is "+data)
}).finally(()=>{        // in finally we can't use data as argument in finally method.
    console.log("Promised is Setteled")
})


let promiseTest = new Promise((res,rej)=>{
    let data = "comming";
    if(data == "comming"){
        res("200")
    }else{
        rej("400")
    }
})

promiseTest.then(()=>{

}).catch(()=>{

}).finally(()=>{

})

console.log(promise)


// this data1 store the status of this promise
// let data1 = fetch("https://api.github.com/users/krishanmohan1").then((response)=>{
//     return response.json();
// }).then((data)=>{
//     console.log(data)
// })

// setTimeout(()=>{
//     console.log(data1)
// },2000)




// new method to handle the promise 

async function data(){
    // let data = await fetch("https://api.github.com/users/krishanmohan1");
    let data = await fetch("https://fakestoreapiserver.reactbd.org/api/users");
    let newData = await data.json();

    console.log(newData)

    for (const element of newData.data) {
        console.log(element._id)
    }

    // for (const element of newData.data) {
    //     console.log(element.name)
    // }

    newData.data.forEach(element => {
        console.log(element.name)
    });
}

data();






