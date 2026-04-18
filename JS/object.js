let mohanData = {
    name:"mohan",
    age:21,
    city:"Begusarai",
    isMarried:false,
    skills:["HTML","CSS","JS"]
}

// console.log(mohanData.skills);


let khansData = new Object({    // create 
    name:"khan",
    age:21,
    city:"BIHAR",
    isMarried:true,
    skills:["HTML","CSS","JS"]

});

// console.log(khansData); // Read
khansData.gender="male";    // Update
delete mohanData.isMarried; // delete


// nested Object

let nestedObject = {
    name:"mohan",
    age:21,
    isMarried:false,
    skills:["HTML","CSS","JS"],
    address:{
        city:"begusarai",
        state:"Bihar",
        pincode:851129
    }
}

// console.log(nestedObject.address.state)


let objectInArray = [
    {
        id:1,
        name : "mohan",
        skils:["JAVA","DSA","AWS"],
        age:22
    },

    {
        id:2,
        name: "khan",
        skils:["JAVA","CPP","WEB"],
        age:21
    }
]

for(let arrData of objectInArray){
    // console.log(arrData);
}

// console.log(...objectInArray)


// let a1 = [1,2,3,4,5];
// let a2 =[0,9,8,7,6];
// let ans =(...a1,a2)
// console.log(ans)

// Object Static Methods :


let KamlaData = {
    name:"mohan",
    age:21,
    city:"Begusarai",
    isMarried:false,
    skills:["HTML","CSS","JS"]
}

// all returns Array
let keys = Object.keys(KamlaData);
console.log(keys);

let Values = Object.values(KamlaData)
console.log(Values);

let entries = Object.entries(KamlaData);
console.log(entries)


// seal  and isSealed
console.log(Object.isSealed(KamlaData));
Object.seal(KamlaData);
console.log(Object.isSealed(KamlaData));

KamlaData.isMarried=true;
console.log(KamlaData);
KamlaData.ratting=3.5;
console.log(KamlaData)


// Freez and isFrozen
console.log("------------------------------------------------------------");
console.log(Object.isSealed(khansData));
Object.freeze(khansData);
console.log(Object.isSealed(khansData));

khansData.ratting=3.5;
khansData.isMarried=false
console.log(khansData)



console.log("#######################################################################################################")


let arr = ["red","yellow","crimson"]

let [red,yellow,crimson] = [...arr];
console.log(red)
console.log(yellow)
console.log(crimson)


console.log("************************************************************************************************************")

let obj = {
        id:2,
        name: "khan",
        skils:["JAVA","CPP","WEB"],
        age:21
}

let {name,age} = {...obj}

console.log(name)
console.log(age)
// console.log(id)      it give error not defined 
