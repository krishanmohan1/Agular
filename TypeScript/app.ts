// export{}

// let a:string= "Mohan";
// a="hello";
// console.log(a);

// let a = 63;     // this is called type Inference
// a="Mohan";
// console.log(a)

// let num=50;
// num=100;
// num="mohan";  // it gives error
// num = null;
// num=undefined;
// num=10n;    // it is bignit

// here type inference fails , so we use type annotation
// let user;
// user="hello"
// user=true;
// user=null;

// This is type annotation
// let user:string;
// user="hello"
// user=true;
// user=null;

// type inference with all the primitive

// let username = "abc";
// let age = 30;
// let skill = null;   //this any type
// let city = undefined;   // this is also any type
// let userdata = Symbol("unique")
// let sal = 1000000n;
// let isQualified = true;

// Type Annotation

// let username:string = "abc";
// console.log(username);
// let age:number = 30;
// console.log(age)
// let skill:null = null;   //this any type
// console.log(skill)
// let city:undefined = undefined;   // this is also any type
// console.log(city)
// let userdata:Symbol = Symbol("unique")
// console.log(userdata)
// let sal:bigint = 1000000n;
// console.log(sal)
// let isQualified:boolean = true;
// console.log(isQualified)

// function in Typescript

function Demo(a: number, b: number): number {
  return a + b;
}
console.log(Demo(15, 25));
// Demo("hello",45);

// task 1
// function demo(a: string, b: string, c?: string) {
//   console.log(a);
//   console.log(b);
//   console.log(c);
// }

// demo("krihan ", "Mohan ");

// function userdata(firstName: string, midName: string, lastName?: string) {
//   return `i am ${firstName} ${lastName}`;
// }

// function Overloading

// function overloading(a: number, b: number): number;
// function overloading(a: string, b: string, c?: string): string;
// function overloading(a: any, b: any, c?: string): any {
//   return a + b;
// }

// overloading("mohan", "krishan");
// overloading("mohan", "krishan", "choudhary");
// overloading(45, 63);
// overloading(45,"mohan");     --> Error no match

// !Type Annotation With Object

let demoObj: {
  name: string;
  age: number;
  city?: string;
  isMarried: boolean;
} = {
  name: "Krishan Mohan",
  age: 56,
  // city:"LPU",
  isMarried: false,
};

console.log(demoObj);

demoObj.isMarried = true;
console.log(demoObj);
console.log(demoObj.name);

// You cant add new or delete the property in from the object

let Person: object;
Person = {
  username: "abc",
  age: 56,
};

console.log(Person);

// Let Car:{
//     carname?: string;
//     brand: string;
//     price?:number;
//     isAvailable?:boolean;
// };

// Car={
//     carname:"BMW",
//     brand:"nhi pata",
// }
// console.log(Car)

// Special Datatype

// 1. any

// let a:any;
// a="abc";
// a=23;
// a=true;
// a={};
// a=[]

// a=40;
// console.log(a.toUpperCase());   // This is disadvatage, it get compiled but error at runtime

//2. unknown        -> In this you must have to check the type

let a: unknown;
a = "abc";
a = 23;
a = true;
a = {};
a = [];

a = "mohan";

if (typeof a === "string") {
  console.log(a.toUpperCase());
} else {
  console.log("not a valid type");
}

function mohan(a: string, b: string, c: string): void {    // you should not return anything 
  console.log(a);
  console.log(b);
  console.log(c);
}

mohan("krishan", "LPU","Mohan")



// function LetUser(a:string):never{
//     throw new Error("404, data not found so we cant reacg the enpoint")
// }

// LetUser("hi")


// function noExecute(a:number):never{
//     throw Error("")
// }


function neverEnd():never{
    while(true){

    }
}

function returnNothing(a:string):void{
    console.log(a)
}

let obj:{
    college:string;
    degree:string;
    address:{city:string;state:string,pincode:string}
};

obj={
    college:"LPU0",
    degree:"BTech",
    address:{
        city:"Punja",
        state:"jalandhar",
        pincode:"851117"
    }
}
console.log(obj)