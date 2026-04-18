// Arrays in Ts

// type Inference
// let arr = [30, 40, 50, 60];
// console.log(arr);

// let strArr = ["hello", "h", "welcome"];
// console.log(strArr);
// // strArr.push(45)

// let arr2 = [true, "mohan", 56];

// Type Annotation

// let arr3: number[] = [12, 23, 44, 64, 65];
// let arr4: string[] = ["mohan", "krishan"];
// let arr5: (number | boolean)[] = [23, 23, true, false];

// arr3[4] = 66;
// arr3[5] = 77;
// console.log(arr3);
// arr3.forEach((ele) => {
//   console.log(ele * 2);
// });

// const arr6: readonly number[] = [12, 44, 45]; // readonly makes it unmodifiable
// console.log(arr6);
// arr6.push(45)        -> not allowed
// in const you can't reassign any value but you can modify it in array

// Arrays Of Object

// This is Array Of Object which is ReadOnly you cant modify it
// let arrOfObject: readonly {
//   username: string;
//   age: number;
//   city?: string;
//   isMarried: boolean;
// }[];

// arrOfObject = [
//   {
//     username: "krishan",
//     age: 56,
//     city: "LPU",
//     isMarried: false,
//   },
//   {
//     username: "Mohan",
//     age: 65,
//     isMarried: false,
//   },
// ];

// console.log(arrOfObject);

// We can restrict the size of array using Tuple, but it get modified by using Array Method

// let arr:[string,number,boolean]=["abc",40,true];
// // arr[3]=5546
// arr.push(45);
// arr.push("Mohan")
// arr.pop()
// arr.shift()
// arr.unshift()
// console.log(arr.length)

// Type Alias
// type customeValue = type

// type demo=string|number|boolean;    // -> It Works Union
// let greet:demo="Hello";
// let mon:demo=45;
// let Name:demo=true;

// type num=number;
// let age:num=45;

// type sign=boolean;
// let isMarried:sign=true;

// // Type Alias for Object

// type obj = {
//     name:string;
//     age?:number;
//     city?:string;
//     isQualified?:string;
// };

// let user1:obj={
//     name:"Mohan"
// }

// let user2:obj={
//     name:"Krishan"
// }

// let user3:obj={
//     name:"LPU"
// }

// Type Alias With Array

// type newArr = (number| string)[];
// let arr: newArr = [12, 23, 32, 123];
// let arr2: newArr = [87, 65, 43, "MOhan"];

// type arrType = (string | number)[];

// function app(arr: arrType): arrType {
//   return arr;
// }
// console.log(app(["mohan", "Krishan", "kamal"]));
// console.log(app([87, 65, 43, "MOhan"]));

// // Type Alias With function

// type fun = (a: string, b: string) => string;

// let funUser: fun = (a, b) => {
//   return `hello ${a} and ${b}`;
// };

// console.log(funUser("krishan", "mohan"));

/*

1. Primitive: Define a type alias Username that represent a simle string;
2. Object: Create a type alias Car with two properties: brand (string) and year (number);
3. Optional Properties: define a profile type  where bio is an optional string and id is a number
4. Function: Create a type alias MathOp for a function that takes two number and return a number
5. Array: Define a type alias Pricelist that represent an array of numbers

*/

// type Username = string;

// type Car = { brand: string; year: number };

// type Profile = { bio?: string; id: number };

// type MathOp = (a: number, b: number) => number;

// type PriceList = number[];

// Merging of two types

// type Demo={
//     name:string;
// }

// type Demo1={
//     city:string
// }

// type Demo2=Demo & Demo1;
// let user:Demo2={
//     name:"",
//     city:""
// }

// type obj = {
//     name:string;
//     skill:string[];
//     data:()=>string;
// }

// let user2:obj = {
//     name:"krishan",
//     skill:["html","css"],
//     data:()=>{
//         return `He is Dev`;
//     }
// }

// console.log(user2)

// // Interface

// interface User {
//   userName: string;
//   age: number;
//   skills: string[];
//   details: () => string;
// }

// let user1:User={
//     userName:"Mohan",
//     age:21,
//     skills:["HTML","CSS","JS","TS"],
//     details:()=>{
//         return `He Lives in LPU.`
//     },
// }

// // Spiting of the interface

// interface lpu{
//     camp:string;
// }

// interface lpu{
//     fees?:number;
// }

// interface lpu{
//     stream?:string;
// }

// let clg:lpu={
//     camp:"punjab",
//     fees:123456,
// }

// // Inheritance in Interface

// interface Machine{
//     price:number;
//     warranty:number;
// }

// interface projector extends Machine{
//     brand:string;
//     resolution:string;
// }

// let abc:projector={
//     price:456,
//     warranty:78,
//     brand:"USHA",
//     resolution:"very High"
// }

// console.log(abc)

// interface laptop{
//     brandName:string;
//     ram:string;
//     ssd:string;
//     weight:number;
// }

// interface lenovo extends laptop{
//     price:number;
//     warranty:number;
//     batteryBackup:number;
// }

// let ideaPad:lenovo={
//     brandName:"lenovo",
//     ram:"8",
//     ssd:"512",
//     weight:3,
//     price:48000,
//     warranty:2,
//     batteryBackup:4
// }

// Object.entries(ideaPad).forEach((ele)=>{
//     console.log(ele.keys+"---->"+ele.values)
// })

// Typescript Class

// This is statically assiging values
// class Demo{
//     userName:string="abc";
//     age:number=40;
// }

// let userData=new Demo();
// console.log(userData)
// console.log(userData.age)

class Demo {
  userName: string;
  age: number;
  constructor(userName: string, age: number) {
    this.userName = userName;
    this.age = age;
  }

  getDetailse() {
    console.log("hello ");
  }
}

let userData = new Demo("Mohan", 21);
console.log(userData);
console.log(userData.age);
userData.getDetailse();
class User extends Demo {
  userCity: string;
  constructor(userName: string, age: number, userCity: string) {
    super(userName, age);
    this.userCity = userCity;
  }
}

let childData = new User("krishan", 21, "Begusarai");
console.log(childData);
console.log(childData.userCity);
childData.getDetailse();

class ITCompany {
  protected name: string;
  networth: number;
  private location: string;
  employeeCount: number;

  constructor(
    name: string,
    networth: number,
    location: string,
    employeeCount: number,
  ) {
    this.name = name;
    this.networth = networth;
    this.location = location;
    this.employeeCount = employeeCount;
  }
}

class Capegimini extends ITCompany {
  tech: string;
  constructor(
    name: string,
    networth: number,
    location: string,
    employeeCount: number,
    tech: string,
  ) {
    super(name, networth, location, employeeCount);
    this.tech = tech;
  }
}

// Type Guard

function demo(a: string | number): string | number {
  // return a.toUpperCase();

  if (typeof a === "string") {
    return a.toUpperCase();
  } else {
    return `not a string`;
  }
}

console.log(demo("Mohan"));
