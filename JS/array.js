

// let arr = [1,25,5,60,4,8965,5,65,4,3]
// console.log(arr);

// arr.push(55);   // it add element at last 
// // console.log(arr);

// arr.push(26,36);
// // console.log(arr);

// // pop 

// arr.pop()
// // console.log(arr);


// arr.unshift(11,12);
// // console.log(arr);

// arr.shift()
// // console.log(arr);


// arr.splice(2,2)
// // console.log(arr);

// console.log(arr);


// arr.splice(2,3,89)
// console.log(arr);


// console.log(arr.reverse());


// let name = ["k","r","i","s","h"];
// console.log(name.join(""));

// let str = "WELCOME";
// console.log(str);
// let arr = Array.from(str);
// console.log(arr);

// let rev = arr.reverse();
// let ans = rev.join("")
// console.log(ans);


// make a fucntion that takes an array and return max num usnig forOf Loop
/*

let array = [12,23,45,56,67,79,9]
let max  = 0;
for (const element of array) {
    max=Math.max(element,max)
}
console.log(max);


function maxInteger(arr) {
    if(arr.length != 0){
        let max = Number.MIN_SAFE_INTEGER;

        for(let arrData of arr){
            if(arrData > max){
                max = arrData;
            }
        }
        return max;
    }
}

console.log(maxInteger([12,13,14,15,16,17,18,19,20])
);


function minValue(arr){
    if(arr.length != 0){
        let min = Number.MAX_SAFE_INTEGER;

        for(let arrData of arr){
            if(arrData < min){
                min = arrData;
            }
        }
        return min;
    }
}

console.log(minValue([12,13,14,15,16,17,18,19,20]));



// even 

let arr = [12,13,14,15,16,17,18,19,20];

for(let arrData of arr){
    if(arrData % 2 == 0){
        console.log("Even --> "+ arrData);
    }
}

for(let arrData of arr){
    if(arrData % 2 != 0){
        console.log("ODD --> "+ arrData);
    }
}



*/

// forEach -> high order function it takes callback as its parameter 



let arr = [12,13,14,15,16,17,18,19,20];
arr.forEach((ele,index, arr)=>{
    console.log(ele);
    console.log(index);
    console.log(arr);
})


// MAP 

let finalPrice = arr.map((ele)=>{
    return ele*20;
})
console.log(finalPrice);

// FILTER 

let filteredPrice = arr.filter((ele)=>{
    if(ele % 2 == 0){
        return ele;
    }
})
console.log(filteredPrice);


// reduce

let arr1 = [12,13,14,15,16,17,18,19,20];


let sumAllOfEle = arr1.reduce((acc,ele)=>{
    
    return acc+ele;
},0)

console.log(sumAllOfEle);


