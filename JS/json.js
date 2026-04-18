let mohanData = {
    name:"mohan",
    age:21,
    city:"Begusarai",
    isMarried:false,
    skills:["HTML","CSS","JS"]
}

// convert it into json

let jsonOject = JSON.stringify(mohanData);
console.log(jsonOject);

// Convert json data to normal data

let normalData = JSON.parse(jsonOject);
console.log(normalData)